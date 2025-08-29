// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract TokenExchange is Ownable(msg.sender) {
    IERC20 public token1;
    IERC20 public token2;
    
    uint256 public exchangeRate; // Number of Token2 per Token1 (fixed precision)

    event Swap(address indexed user, uint256 amountToken1, uint256 amountToken2);

    constructor(address _token1, address _token2, uint256 _exchangeRate) {
        token1 = IERC20(_token1);
        token2 = IERC20(_token2);
        exchangeRate = _exchangeRate;
    }

    function setExchangeRate(uint256 _exchangeRate) external onlyOwner {
        require(_exchangeRate > 0, "Invalid rate");
        exchangeRate = _exchangeRate;
    }

    function exchange(uint256 amountToken1) external returns (uint256) {
        require(amountToken1 > 0, "Amount must be greater than 0");

        uint256 amountToken2 = (amountToken1 * exchangeRate) / 1e18; // Fixed precision arithmetic

        require(token1.balanceOf(msg.sender) >= amountToken1, "Insufficient Token1 balance");
        require(token2.balanceOf(address(this)) >= amountToken2, "Insufficient liquidity");

        token1.transferFrom(msg.sender, address(this), amountToken1);
        token2.transfer(msg.sender, amountToken2);

        emit Swap(msg.sender, amountToken1, amountToken2);
        return amountToken2;
    }
}
