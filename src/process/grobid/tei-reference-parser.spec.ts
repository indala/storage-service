import { describe, expect, it } from '@jest/globals';
import {
  normalizeDoi,
  parseGrobidTeiReferences,
  TeiParseError,
} from './tei-reference-parser';

describe('tei-reference-parser', () => {
  it('normalizes DOI strings across formats', () => {
    expect(normalizeDoi('https://doi.org/10.1000/XYZ.123')).toBe(
      '10.1000/xyz.123',
    );
    expect(normalizeDoi('http://dx.doi.org/10.1000/ABC')).toBe('10.1000/abc');
    expect(normalizeDoi('doi: 10.68139/IJITEST.2026.01.001')).toBe(
      '10.68139/ijitest.2026.01.001',
    );
    expect(normalizeDoi('   ')).toBeNull();
    expect(normalizeDoi(null)).toBeNull();
  });

  it('parses structured references, multiple authors, and preserves raw text', () => {
    const tei = `<?xml version="1.0" encoding="UTF-8"?>
<TEI xmlns="http://www.tei-c.org/ns/1.0">
  <teiHeader>
    <encodingDesc>
      <appInfo>
        <application version="0.8.1" ident="GROBID" />
      </appInfo>
    </encodingDesc>
  </teiHeader>
  <text>
    <back>
      <div type="references">
        <listBibl>
          <biblStruct xml:id="b0" coords="4,72.0,510.2,450.0,22.0">
            <analytic>
              <title level="a" type="main">Deep Learning for Edge IoT</title>
              <author>
                <persName>
                  <forename type="first">Aarav</forename>
                  <forename type="middle">K.</forename>
                  <surname>Sharma</surname>
                </persName>
              </author>
              <author>
                <persName>
                  <forename type="first">Maya</forename>
                  <surname>Patel</surname>
                </persName>
              </author>
              <idno type="DOI">https://doi.org/10.1109/IOT.2025.12345</idno>
            </analytic>
            <monogr>
              <title level="j">IEEE Internet of Things Journal</title>
              <idno type="ISSN">2327-4662</idno>
              <imprint>
                <publisher>IEEE</publisher>
                <biblScope unit="volume">12</biblScope>
                <biblScope unit="issue">3</biblScope>
                <biblScope unit="page" from="101" to="115" />
                <date type="published" when="2025-05" />
              </imprint>
            </monogr>
            <note type="raw_reference">[1] A. K. Sharma and M. Patel, "Deep Learning for Edge IoT," IEEE IoT J., vol. 12, no. 3, pp. 101-115, 2025, doi: 10.1109/IOT.2025.12345.</note>
          </biblStruct>
          <biblStruct xml:id="b1">
            <monogr>
              <title level="m">Unstructured Technical Report Without DOI</title>
              <imprint>
                <date when="2021">2021</date>
              </imprint>
            </monogr>
            <ptr target="https://example.org/report.pdf" />
            <note type="raw_reference">[2] Unstructured Technical Report Without DOI, 2021. https://example.org/report.pdf</note>
          </biblStruct>
        </listBibl>
      </div>
    </back>
  </text>
</TEI>`;

    const result = parseGrobidTeiReferences(tei);

    expect(result.parserVersion).toBe('0.8.1');
    expect(result.references).toHaveLength(2);

    const first = result.references[0]!;
    expect(first.sequenceNumber).toBe(1);
    expect(first.rawText).toContain('[1] A. K. Sharma');
    expect(first.title).toBe('Deep Learning for Edge IoT');
    expect(first.authors).toEqual([
      {
        fullName: 'Aarav K. Sharma',
        firstName: 'Aarav',
        middleName: 'K.',
        lastName: 'Sharma',
      },
      {
        fullName: 'Maya Patel',
        firstName: 'Maya',
        middleName: null,
        lastName: 'Patel',
      },
    ]);
    expect(first.year).toBe(2025);
    expect(first.journalOrConference).toBe('IEEE Internet of Things Journal');
    expect(first.publisher).toBe('IEEE');
    expect(first.volume).toBe('12');
    expect(first.issue).toBe('3');
    expect(first.pages).toBe('101-115');
    expect(first.doi).toBe('https://doi.org/10.1109/IOT.2025.12345');
    expect(first.normalizedDoi).toBe('10.1109/iot.2025.12345');
    expect(first.issn).toBe('2327-4662');
    expect(first.sourceLocation).toBe('4,72.0,510.2,450.0,22.0');
    expect(first.warnings).toEqual([]);

    const second = result.references[1]!;
    expect(second.sequenceNumber).toBe(2);
    expect(second.doi).toBeNull();
    expect(second.normalizedDoi).toBeNull();
    expect(second.url).toBe('https://example.org/report.pdf');
    expect(second.year).toBe(2021);
    expect(second.warnings).toContain('missing_authors');
  });

  it('returns empty references list for empty listBibl', () => {
    const tei = `<TEI><text><back><listBibl /></back></text></TEI>`;
    const result = parseGrobidTeiReferences(tei);
    expect(result.references).toEqual([]);
  });

  it('throws TeiParseError on invalid or non-TEI XML', () => {
    expect(() => parseGrobidTeiReferences('')).toThrow(TeiParseError);
    expect(() =>
      parseGrobidTeiReferences('<html><body>oops</body></html>'),
    ).toThrow(TeiParseError);
  });
});
