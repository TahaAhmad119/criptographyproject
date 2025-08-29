const { ethers } = require("hardhat");

async function main() {
    const MyToken = await ethers.getContractFactory("MyToken");
    const myToken = await MyToken.deploy();

    // Wait for the contract to be deployed
    await myToken.waitForDeployment();

    console.log("Token deployed to:", await myToken.getAddress());
}

// Run the function and catch errors
main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error);
        process.exit(1);
    });

