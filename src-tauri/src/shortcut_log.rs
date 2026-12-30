//! A small local log about the keyboard shortcuts, for "the shortcut stopped working" reports: the hook being installed,
//! lost and put back, keys found stuck, shortcuts detected, and the popup and its lists opening and closing. It holds no text, no key strokes and no program names,
//! and it is never sent anywhere.

use std::fs::{self, OpenOptions};
use std::io::Write;
use std::path::{Path, PathBuf};
use std::sync::OnceLock;
use std::time::{SystemTime, UNIX_EPOCH};

use tauri::{AppHandle, Manager};

/// Past this size the file is kept as `shortcuts.old.log` and a new one is started.
const MAX_BYTES: u64 = 256 * 1024;

static PATH: OnceLock<PathBuf> = OnceLock::new();

/// Choose the file (`%LOCALAPPDATA%\lab.seconddawn.owll\logs\shortcuts.log`) and note which version started.
pub fn init(app: &AppHandle) {
    let Ok(dir) = app.path().app_log_dir() else { return };
    let _ = fs::create_dir_all(&dir);
    if PATH.set(dir.join("shortcuts.log")).is_ok() {
        line(&format!("Owl-L {} started", app.package_info().version));
    }
}

/// Add a line. Nothing happens before `init` (unit tests), and a full disk is not worth an error.
pub fn line(message: &str) {
    if let Some(path) = PATH.get() {
        append(path, message, SystemTime::now(), MAX_BYTES);
    }
}

fn append(path: &Path, message: &str, now: SystemTime, max_bytes: u64) {
    if fs::metadata(path).is_ok_and(|m| m.len() >= max_bytes) {
        let _ = fs::rename(path, path.with_extension("old.log"));
    }
    if let Ok(mut file) = OpenOptions::new().create(true).append(true).open(path) {
        let _ = writeln!(file, "{} {message}", utc(now));
    }
}

/// "2026-12-30 07:05:09Z"
fn utc(time: SystemTime) -> String {
    let secs = time.duration_since(UNIX_EPOCH).map(|d| d.as_secs()).unwrap_or(0);
    let (days, rest) = (secs / 86_400, secs % 86_400);
    // Days to year, month, day (Howard Hinnant's civil_from_days).
    let z = days + 719_468;
    let (era, doe) = (z / 146_097, z % 146_097);
    let yoe = (doe - doe / 1460 + doe / 36_524 - doe / 146_096) / 365;
    let doy = doe - (365 * yoe + yoe / 4 - yoe / 100);
    let mp = (5 * doy + 2) / 153;
    let day = doy - (153 * mp + 2) / 5 + 1;
    let month = if mp < 10 { mp + 3 } else { mp - 9 };
    let year = yoe + era * 400 + u64::from(month <= 2);
    format!("{year:04}-{month:02}-{day:02} {:02}:{:02}:{:02}Z", rest / 3600, rest / 60 % 60, rest % 60)
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::time::Duration;

    #[test]
    fn lines_carry_the_time_and_a_full_file_is_set_aside_once() {
        let at = |secs| UNIX_EPOCH + Duration::from_secs(secs);
        assert_eq!(utc(at(0)), "1970-01-01 00:00:00Z");
        assert_eq!(utc(at(1_709_251_199)), "2024-02-29 23:59:59Z");
        let dir = std::env::temp_dir().join(format!("owll-shortcut-log-{}", std::process::id()));
        fs::create_dir_all(&dir).unwrap();
        let file = dir.join("shortcuts.log");
        append(&file, "first", at(0), 10);
        append(&file, "second", at(60), 10);
        assert_eq!(fs::read_to_string(dir.join("shortcuts.old.log")).unwrap(), "1970-01-01 00:00:00Z first\n");
        assert_eq!(fs::read_to_string(&file).unwrap(), "1970-01-01 00:01:00Z second\n");
        fs::remove_dir_all(&dir).unwrap();
    }
}
