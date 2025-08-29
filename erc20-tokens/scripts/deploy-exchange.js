const { ethers } = require("hardhat");

async function main() {
    const [deployer] = await ethers.getSigners();

    console.log("Deploying Exchange contract...");
    console.log("Deployer Address:", deployer.address);

    // Convert the addresses to checksum format using ethers.getAddress()
    const token1Address = ethers.getAddress("0xbfd2071afcfe0cac12137a33b7fd6b5c25d14a85"); 
    const token2Address = ethers.getAddress("0x3ea535b721280acb581180f8299ac0dbecc72e30");

    console.log("Token1 Address:", token1Address);
    console.log("Token2 Address:", token2Address);

    // Convert exchange rate to big number (1 token with 18 decimals)
    const exchangeRate = ethers.parseUnits("1", 18);

    // Deploy the contract
    const Exchange = await ethers.getContractFactory("TokenExchange");
    const exchange = await Exchange.deploy(token1Address, token2Address, exchangeRate);

    await exchange.waitForDeployment();  // Updated from `.deployed()`

    console.log("✅ Exchange Contract deployed to:", await exchange.getAddress());
}

main().catch((error) => {
    console.error("❌ Deployment failed:", error);
    process.exit(1);
});
