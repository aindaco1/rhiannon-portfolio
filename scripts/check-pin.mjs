import { readFile } from "node:fs/promises";
import { assertConsumerPin } from "../shared/dust-wave-platform/packages/test-core/src/consumer-pin.js";

const pin = JSON.parse(await readFile("platform.json", "utf8"));
assertConsumerPin({ root: process.cwd(), expectedCommit: pin.commit, packages: pin.packages });
console.log(`Platform ${pin.release}: ${pin.commit}`);
