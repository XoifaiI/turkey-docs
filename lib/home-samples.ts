const encrypt = `use turkey::Error;
use turkey::chacha::XChaCha20Poly1305;
use turkey::rng::os_entropy;

// In-place; transmit the nonce and tag with the ciphertext.
fn encrypt(message: &mut [u8], key: &[u8; 32]) -> Result<([u8; 24], [u8; 16]), Error> {
    let mut nonce = [0u8; 24];
    os_entropy(&mut nonce)?;
    let tag = XChaCha20Poly1305::seal_in_place(key, &nonce, &[], message)?;
    Ok((nonce, tag))
}

fn decrypt(
    message: &mut [u8],
    nonce: &[u8; 24],
    tag: &[u8; 16],
    key: &[u8; 32],
) -> Result<(), Error> {
    XChaCha20Poly1305::open_in_place(key, nonce, &[], message, tag)
}`;

const sign = `use turkey::curve25519::{Ed25519, Ed25519Signer};
use turkey::rng::os_entropy;
use turkey::{Error, SecretBuf};

fn sign(signer: &Ed25519Signer, message: &[u8]) -> Result<[u8; 64], Error> {
    let mut random = SecretBuf::<32>::zeroed();
    os_entropy(&mut *random)?;
    signer.sign(message, &random)
}

fn verify(public_key: &[u8; 32], signature: &[u8; 64], message: &[u8]) -> Result<(), Error> {
    Ed25519::verify(public_key, signature, message)
}`;

const agree = `use turkey::rng::os_entropy;
use turkey::xwing::{
    XWING_CT_BYTES, XWING_EK_BYTES, XWING_ENCAPS_RAND_BYTES, XWING_SS_BYTES,
    XWing, XWingDk,
};
use turkey::{Error, SecretBuf, Workspace};

// Hybrid KEM: secure if either ML-KEM-768 or X25519 is unbroken.
fn sender(
    encapsulation_key: &[u8; XWING_EK_BYTES],
    workspace: &mut Workspace<'_>,
) -> Result<([u8; XWING_CT_BYTES], [u8; XWING_SS_BYTES]), Error> {
    let mut random = SecretBuf::<XWING_ENCAPS_RAND_BYTES>::zeroed();
    os_entropy(&mut *random)?;
    let mut ciphertext = [0u8; XWING_CT_BYTES];
    let mut shared_secret = [0u8; XWING_SS_BYTES];
    XWing::encaps(&mut ciphertext, &mut shared_secret, encapsulation_key, &random, workspace)?;
    Ok((ciphertext, shared_secret))
}

fn receiver(
    ciphertext: &[u8; XWING_CT_BYTES],
    decapsulation_key: &XWingDk,
    workspace: &mut Workspace<'_>,
) -> Result<[u8; XWING_SS_BYTES], Error> {
    let mut shared_secret = [0u8; XWING_SS_BYTES];
    decapsulation_key.decaps(&mut shared_secret, ciphertext, workspace)?;
    Ok(shared_secret)
}`;

const hash = `use turkey::Error;
use turkey::blake3::Blake3;
use turkey::sha2::hkdf_sha256;

fn fingerprint(data: &[u8]) -> Result<[u8; 32], Error> {
    Blake3::digest(data)
}

// Label provides domain separation between derived keys.
fn derive(secret: &[u8; 32], label: &[u8]) -> Result<[u8; 32], Error> {
    let mut derived_key = [0u8; 32];
    hkdf_sha256(&[], secret, label, &mut derived_key)?;
    Ok(derived_key)
}`;

export const samples = [
  { name: "Encrypt", code: encrypt },
  { name: "Sign", code: sign },
  { name: "Key exchange", code: agree },
  { name: "Hash", code: hash },
];
