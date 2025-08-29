const { ethers } = require("hardhat");

async function main() {
    const TokenB = await ethers.getContractFactory("TokenB");
    const tokenB = await TokenB.deploy();

    await tokenB.waitForDeployment(); // Ensure it's deployed

    console.log("TokenB deployed to:", await tokenB.getAddress());
}

main().catch((error) => {
    console.error(error);
    process.exit(1);
});
