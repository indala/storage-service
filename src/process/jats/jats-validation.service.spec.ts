import { createHash } from 'node:crypto';
import * as fs from 'node:fs/promises';
import * as path from 'node:path';
import { describe, expect, it, jest } from '@jest/globals';
import { Readable } from 'node:stream';
import { JatsValidationService } from './jats-validation.service';

const validJats = `<?xml version="1.0" encoding="UTF-8"?>
<article dtd-version="1.3" article-type="research-article" xml:lang="en"
  xmlns:xlink="http://www.w3.org/1999/xlink">
  <front>
    <journal-meta>
      <journal-id journal-id-type="publisher-id">IJITEST</journal-id>
      <journal-title-group><journal-title>Test Journal</journal-title></journal-title-group>
      <issn pub-type="epub">1234-5678</issn>
      <publisher><publisher-name>Test Publisher</publisher-name></publisher>
    </journal-meta>
    <article-meta>
      <article-id pub-id-type="publisher-id">TEST-1</article-id>
      <title-group><article-title>Test article</article-title></title-group>
      <contrib-group>
        <contrib contrib-type="author">
          <name><surname>Researcher</surname><given-names>A</given-names></name>
        </contrib>
      </contrib-group>
      <pub-date date-type="pub" publication-format="electronic"><year>2026</year></pub-date>
      <abstract><p>Test abstract.</p></abstract>
    </article-meta>
  </front>
  <body><sec><title>Introduction</title><p>Test body.</p></sec></body>
</article>`;

describe('JatsValidationService', () => {
  const createService = (xml: string) => {
    const bytes = Buffer.from(xml, 'utf8');
    const storageService = {
      getFileStream: jest.fn(() => Promise.resolve(Readable.from([bytes]))),
    };
    return {
      service: new JatsValidationService(storageService as never),
      checksum: createHash('sha256').update(bytes).digest('hex'),
      storageService,
    };
  };

  it('validates against the bundled official JATS 1.3 Publishing XSD', async () => {
    const { service, checksum } = createService(validJats);
    const result = await service.validateStoredJats(
      'production/test/article.xml',
      checksum,
    );

    expect(result.success).toBe(true);
    expect(result.schemaVersion).toBe('1.3');
    expect(result.validatorName).toBe('xmllint-wasm/libxml2');
    expect(result.issues).toEqual([]);
    expect(result.valid).toBe(true);
  });

  it('accepts the production JATS generator output against the bundled XSD', async () => {
    const fixturePath = path.join(
      process.cwd(),
      'src/process/jats/fixtures/production-generated.xml',
    );
    const generatedXml = await fs.readFile(fixturePath, 'utf8');
    const { service, checksum } = createService(generatedXml);
    const result = await service.validateStoredJats(
      'production/test/generated.xml',
      checksum,
    );

    expect(result.issues).toEqual([]);
    expect(result.valid).toBe(true);
  });

  it('rejects invalid JATS structure with schema diagnostics', async () => {
    const invalid = validJats.replace(
      '<title-group><article-title>Test article</article-title></title-group>',
      '',
    );
    const { service, checksum } = createService(invalid);
    const result = await service.validateStoredJats(
      'production/test/article.xml',
      checksum,
    );

    expect(result.valid).toBe(false);
    expect(result.issues.length).toBeGreaterThan(0);
    expect(result.issues.every((issue) => issue.severity === 'error')).toBe(
      true,
    );
  });

  it('rejects a mismatched stored artifact checksum before XML validation', async () => {
    const { service } = createService(validJats);
    await expect(
      service.validateStoredJats('production/test/article.xml', 'a'.repeat(64)),
    ).rejects.toThrow('Stored JATS checksum does not match');
  });

  it('rejects document type and entity declarations', async () => {
    const { service, checksum } = createService(
      `<!DOCTYPE article [<!ENTITY x "bad">]>${validJats}`,
    );
    await expect(
      service.validateStoredJats('production/test/article.xml', checksum),
    ).rejects.toThrow('must not declare external document types or entities');
  });
});

it('rejects invalid UTF-8 before schema validation', async () => {
  const bytes = Buffer.from([0xc3, 0x28]);
  const storageService = {
    getFileStream: jest.fn(() => Promise.resolve(Readable.from([bytes]))),
  };
  const checksum = createHash('sha256').update(bytes).digest('hex');
  const service = new JatsValidationService(storageService as never);

  await expect(
    service.validateStoredJats('production/test/invalid.xml', checksum),
  ).rejects.toThrow('valid UTF-8');
});
