// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract NftCollection is ERC721, Ownable {
    uint256 public maxSupply;
    uint256 public totalSupply;
    bool public paused = false;
    string private baseUri;

    mapping(uint256 => string) private _tokenURIs;

    event Minted(address indexed to, uint256 indexed tokenId);

    constructor(
        string memory name_,
        string memory symbol_,
        uint256 maxSupply_,
        string memory baseUri_
    ) ERC721(name_, symbol_) {
        maxSupply = maxSupply_;
        baseUri = baseUri_;
        totalSupply = 0;
    }

    modifier notPaused() {
        require(!paused, "Minting is paused");
        _;
    }

    function pause() external onlyOwner {
        paused = true;
    }

    function unpause() external onlyOwner {
        paused = false;
    }

    function safeMint(address to, uint256 tokenId) external onlyOwner notPaused {
        require(to != address(0), "Cannot mint to zero address");
        require(!_exists(tokenId), "Token already minted");
        require(totalSupply + 1 <= maxSupply, "Max supply reached");

        _safeMint(to, tokenId);
        totalSupply += 1;

        emit Minted(to, tokenId);
    }

    function tokenURI(uint256 tokenId) public view override returns (string memory) {
        require(_exists(tokenId), "ERC721Metadata: URI query for nonexistent token");
        string memory _tokenURI = _tokenURIs[tokenId];
        if (bytes(_tokenURI).length > 0) {
            return _tokenURI;
        }
        return string(abi.encodePacked(baseUri, _toString(tokenId)));
    }

    function setTokenURI(uint256 tokenId, string memory _uri) external onlyOwner {
        require(_exists(tokenId), "Token does not exist");
        _tokenURIs[tokenId] = _uri;
    }

    function _toString(uint256 value) internal pure returns (string memory) {
        if (value == 0) return "0";
        uint256 temp = value;
        uint256 digits;
        while (temp != 0) {
            digits++;
            temp /= 10;
        }
        bytes memory buffer = new bytes(digits);
        while (value != 0) {
            digits -= 1;
            buffer[digits] = bytes1(uint8(48 + uint256(value % 10)));
            value /= 10;
        }
        return string(buffer);
    }
}