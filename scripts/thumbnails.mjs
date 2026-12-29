import sharp from "sharp";
import { readFile, mkdir } from "node:fs/promises";
import ts from "typescript";
const source = await readFile("src/data/products.ts","utf8");
const js = ts.transpile(source,{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022});
const {PRODUCTS} = await import("data:text/javascript;base64,"+Buffer.from(js).toString("base64"));
await mkdir("public/images/share",{recursive:true});
for (const product of PRODUCTS) {
  await sharp("public"+product.images[0]).resize(720,960,{fit:"contain",background:"#faf7f2"}).jpeg({quality:85,mozjpeg:true}).toFile("public/images/share/"+product.sku+".jpg");
}
