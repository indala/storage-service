# NISO JATS 1.3 Journal Publishing XSD

This directory contains the official NLM/NISO JATS 1.3 Journal Publishing Tag Set W3C XML Schema distribution (MathML 2 edition).

Source: https://public.nlm.nih.gov/projects/jats/publishing/1.3/xsd/JATS-Publishing-1-3-MathML2-XSD.zip
Schema documentation: https://jats.nlm.nih.gov/publishing/1.3/xsd.html
Stable schema: https://jats.nlm.nih.gov/publishing/1.3/xsd/JATS-journalpublishing1-3.xsd

The main schema imports/includes modules from this directory. Keep the relative directory structure intact. Validation is local using xmllint-wasm/libxml2; no manuscript XML is sent to NLM or any public endpoint.

Do not modify upstream schema files in place. If the official schema is updated, replace the complete distribution and record its source/version here.
