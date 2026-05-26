import { normalizePath, Plugin, parseYaml, TFile } from "obsidian";

import { getFilteredCsvData } from "./csv_table";
import { TableRenderer, renderErrorPre } from "./render";
import { CsvTableSpec } from "./types";
import { getErrorMessage } from "./util";

export default class CsvTablePlugin extends Plugin {
  async onload() {
    this.registerMarkdownCodeBlockProcessor(
      "csvtable",
      async (csvSpecString: string, el, ctx) => {
        try {
          let tableSpec: CsvTableSpec = {
            source: "", // Assert that this has a proper value below
          };
          try {
            tableSpec = parseYaml(csvSpecString);
          } catch (e) {
            throw new Error(`Could not parse CSV table spec: ${getErrorMessage(e)}`);
          }

          if (!tableSpec.source) {
            throw new Error("Parameter 'source' is required.");
          }

          const sourcePath = normalizePath(tableSpec.source);
          const file = this.app.vault.getAbstractFileByPath(sourcePath);
          if (!(file instanceof TFile)) {
            throw new Error(
              `CSV file '${tableSpec.source}' could not be found.`
            );
          }
          const csvData = await this.app.vault.cachedRead(file);

          const filteredCsvData = getFilteredCsvData(tableSpec, csvData);
          ctx.addChild(
            new TableRenderer(filteredCsvData.columns, filteredCsvData.rows, el)
          );
        } catch (e) {
          renderErrorPre(el, getErrorMessage(e));
          return;
        }
      }
    );
  }
}
