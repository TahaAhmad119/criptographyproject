require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config(); // Load environment variables

module.exports = {
  solidity: "0.8.28",
  networks: {
    sepolia: {
      url: process.env.SEPOLIA_RPC_URL, // Correct way to use environment variables
      accounts: [process.env.PRIVATE_KEY] // Correctly fetching private key
    }
  }
};
