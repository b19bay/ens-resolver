const { ethers } = require("ethers");
async function resolveEns(name) {
  const provider = new ethers.JsonRpcProvider("https://eth.llamarpc.com");
  const address = await provider.resolveName(name);
  console.log(address ? `✅ ${name} → ${address}` : `❌ Not found`);
}
const name = process.argv[2];
if (!name) { console.error("Usage: node index.js name.eth"); process.exit(1); }
resolveEns(name).catch((e) => console.error(e.message));
