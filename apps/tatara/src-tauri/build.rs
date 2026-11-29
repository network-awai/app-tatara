fn main() {
    if std::env::var("CARGO_CFG_TARGET_OS").ok().as_deref() == Some("android") {
        // NDK r27 needs explicit 16 KiB alignment for the library shipped in the APK.
        println!("cargo::rustc-link-arg-cdylib=-Wl,-z,max-page-size=16384");
        println!("cargo::rustc-link-arg-cdylib=-Wl,-z,common-page-size=16384");
    }

    tauri_build::try_build(tauri_build::Attributes::new().app_manifest(
        tauri_build::AppManifest::new().commands(&[
            "tatara_identity", "tatara_config_get", "tatara_config_set", "tatara_runs", "tatara_bundle",
        ]),
    )).expect("Tatara build");
}
