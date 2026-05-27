<!-- @mp-sentinel-generated generatorVersion=2.0.0 sourceIndexSchema=1.3 sourceIndexHash=5bba5ae645e32cbd agent=claude projectName=genie-solution-landing-page -->
## Public API Surface

### Risk Surface

| Risk Type | Count |
|---|---|
| default-export | 3 |
| hub-file | 3 |

### Risk Details

- **default-export**: `eslint.config.mjs` - Default export - harder to tree-shake
- **default-export**: `next.config.ts` - Default export - harder to tree-shake
- **default-export**: `postcss.config.mjs` - Default export - harder to tree-shake
- **hub-file**: `src/components/layout/MStripeDivider.tsx` (4 importers) - Imported by 4 file(s) - high blast radius
- **hub-file**: `src/components/ui/button.tsx` (6 importers) - Imported by 6 file(s) - high blast radius
- **hub-file**: `src/lib/utils.ts` (3 importers) - Imported by 3 file(s) - high blast radius