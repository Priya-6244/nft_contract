const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("NftCollection", function () {
  let nft, owner, addr1, addr2;

  const NAME = "MyNFT";
  const SYMBOL = "MNFT";
  const MAX_SUPPLY = 5;
  const BASE_URI = "https://example.com/token/";

  beforeEach(async function () {
    [owner, addr1, addr2] = await ethers.getSigners();
    const NFT = await ethers.getContractFactory("NftCollection");
    nft = await NFT.deploy(NAME, SYMBOL, MAX_SUPPLY, BASE_URI);
    await nft.deployed();
  });

  it("should set initial parameters correctly", async function () {
    expect(await nft.name()).to.equal(NAME);
    expect(await nft.symbol()).to.equal(SYMBOL);
    expect(await nft.maxSupply()).to.equal(MAX_SUPPLY);
    expect(await nft.totalSupply()).to.equal(0);
  });

  it("owner can mint tokens", async function () {
    await nft.safeMint(addr1.address, 1);
    expect(await nft.ownerOf(1)).to.equal(addr1.address);
    expect(await nft.totalSupply()).to.equal(1);
  });

  it("cannot mint beyond max supply", async function () {
    for (let i = 1; i <= MAX_SUPPLY; i++) {
      await nft.safeMint(addr1.address, i);
    }
    await expect(nft.safeMint(addr1.address, 6)).to.be.revertedWith("Max supply reached");
  });

  it("non-owner cannot mint", async function () {
    await expect(nft.connect(addr1).safeMint(addr1.address, 1)).to.be.revertedWith("Ownable: caller is not the owner");
  });

  it("can transfer and approve tokens", async function () {
    await nft.safeMint(addr1.address, 1);

    await nft.connect(addr1).approve(addr2.address, 1);
    expect(await nft.getApproved(1)).to.equal(addr2.address);

    await nft.connect(addr2).transferFrom(addr1.address, addr2.address, 1);
    expect(await nft.ownerOf(1)).to.equal(addr2.address);
  });

  it("pausing prevents minting", async function () {
    await nft.pause();
    await expect(nft.safeMint(addr1.address, 1)).to.be.revertedWith("Minting is paused");
    await nft.unpause();
    await nft.safeMint(addr1.address, 1);
    expect(await nft.ownerOf(1)).to.equal(addr1.address);
  });

  it("tokenURI works correctly", async function () {
    await nft.safeMint(addr1.address, 1);
    expect(await nft.tokenURI(1)).to.equal(BASE_URI + "1");
  });
});