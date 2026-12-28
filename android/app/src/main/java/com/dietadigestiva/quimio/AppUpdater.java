package com.dietadigestiva.quimio;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.Intent;
import android.content.pm.PackageInfo;
import android.net.Uri;
import android.os.Build;
import android.provider.Settings;
import android.util.TypedValue;
import android.widget.LinearLayout;
import android.widget.ProgressBar;
import android.widget.TextView;
import android.widget.Toast;

import androidx.core.content.FileProvider;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.BufferedReader;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.atomic.AtomicBoolean;

public class AppUpdater {

    private static final String GITHUB_LATEST_RELEASE_API =
            "https://api.github.com/repos/DwesAplicacionWeb/dgaz/releases/latest";
    private static final String GITHUB_RELEASES_PAGE =
            "https://github.com/DwesAplicacionWeb/dgaz/releases/latest";
    private static final String USER_AGENT = "Dgaz-Android-Updater";
    private static final int TIMEOUT_MS = 6000;
    private static final int MAX_REDIRECTS = 5;

    private final Activity activity;
    private final ExecutorService executor = Executors.newSingleThreadExecutor();

    private String pendingApkUrl;
    private String pendingApkName;
    private String pendingTag;

    public AppUpdater(Activity activity) {
        this.activity = activity;
    }

    public String getInstalledVersionName() {
        try {
            PackageInfo info = activity.getPackageManager()
                    .getPackageInfo(activity.getPackageName(), 0);
            if (info.versionName != null && !info.versionName.trim().isEmpty()) {
                return info.versionName.trim();
            }
        } catch (Exception ignored) {
        }
        return "1.1.0";
    }

    public static int compareVersions(String v1, String v2) {
        String c1 = stripPrefix(v1);
        String c2 = stripPrefix(v2);
        String[] p1 = c1.split("\\.");
        String[] p2 = c2.split("\\.");
        int len = Math.max(p1.length, p2.length);
        for (int i = 0; i < len; i++) {
            int n1 = i < p1.length ? parsePart(p1[i]) : 0;
            int n2 = i < p2.length ? parsePart(p2[i]) : 0;
            if (n1 != n2) {
                return Integer.compare(n1, n2);
            }
        }
        return 0;
    }

    private static String stripPrefix(String v) {
        if (v == null) return "0";
        String s = v.trim();
        if (s.startsWith("v") || s.startsWith("V")) {
            s = s.substring(1);
        }
        return s;
    }

    private static int parsePart(String part) {
        StringBuilder digits = new StringBuilder();
        for (int i = 0; i < part.length(); i++) {
            char c = part.charAt(i);
            if (Character.isDigit(c)) {
                digits.append(c);
            } else {
                break;
            }
        }
        if (digits.length() == 0) return 0;
        try {
            return Integer.parseInt(digits.toString());
        } catch (NumberFormatException e) {
            return 0;
        }
    }

    private boolean isActivityUsable() {
        return activity != null && !activity.isFinishing() && !activity.isDestroyed();
    }

    public void checkForUpdates(final boolean userInitiated) {
        final String currentVersion = getInstalledVersionName();
        executor.execute(() -> {
            HttpURLConnection conn = null;
            try {
                URL url = new URL(GITHUB_LATEST_RELEASE_API);
                conn = (HttpURLConnection) url.openConnection();
                conn.setRequestMethod("GET");
                conn.setConnectTimeout(TIMEOUT_MS);
                conn.setReadTimeout(TIMEOUT_MS);
                conn.setRequestProperty("Accept", "application/vnd.github+json");
                conn.setRequestProperty("User-Agent", USER_AGENT);

                int code = conn.getResponseCode();
                if (code < 200 || code >= 300) {
                    if (userInitiated) {
                        showToastOnUi("No se pudo comprobar actualizaciones (HTTP " + code + ").");
                    }
                    return;
                }

                StringBuilder sb = new StringBuilder();
                try (BufferedReader reader = new BufferedReader(
                        new InputStreamReader(conn.getInputStream(), StandardCharsets.UTF_8))) {
                    String line;
                    while ((line = reader.readLine()) != null) {
                        sb.append(line);
                    }
                }

                JSONObject json = new JSONObject(sb.toString());
                String remoteTag = json.optString("tag_name", "").trim();
                String body = json.optString("body", "").trim();
                JSONArray assets = json.optJSONArray("assets");

                String apkUrl = null;
                String apkName = "Dgaz-update.apk";
                if (assets != null) {
                    for (int i = 0; i < assets.length(); i++) {
                        JSONObject asset = assets.optJSONObject(i);
                        if (asset == null) continue;
                        String name = asset.optString("name", "");
                        if (name.toLowerCase().endsWith(".apk")) {
                            apkUrl = asset.optString("browser_download_url", "");
                            apkName = name;
                            break;
                        }
                    }
                }

                if (!remoteTag.isEmpty() && compareVersions(remoteTag, currentVersion) > 0
                        && apkUrl != null && !apkUrl.isEmpty()) {
                    final String fUrl = apkUrl;
                    final String fName = apkName;
                    final String fTag = remoteTag;
                    final String fNotes = body.length() > 420 ? body.substring(0, 420) + "…" : body;
                    activity.runOnUiThread(() -> showUpdateAvailableDialog(currentVersion, fTag, fNotes, fUrl, fName));
                } else if (userInitiated) {
                    showToastOnUi("Ya tienes la última versión (v" + currentVersion + ").");
                }
            } catch (Exception e) {
                if (userInitiated) {
                    showToastOnUi("No se pudo comprobar si hay actualizaciones. Revisa tu conexión.");
                }
            } finally {
                if (conn != null) {
                    conn.disconnect();
                }
            }
        });
    }

    private void showUpdateAvailableDialog(String currentVersion, String remoteTag,
                                           String notes, String apkUrl, String apkName) {
        if (!isActivityUsable()) return;
        StringBuilder msg = new StringBuilder();
        msg.append("Tienes instalada la versión v").append(currentVersion).append(".\n");
        if (notes != null && !notes.isEmpty()) {
            msg.append("\nNovedades:\n").append(notes);
        } else {
            msg.append("\nHay una nueva versión disponible lista para descargar e instalar.");
        }

        new AlertDialog.Builder(activity)
                .setTitle("Actualización disponible (" + remoteTag + ")")
                .setMessage(msg.toString())
                .setPositiveButton("Actualizar", (d, w) -> startUpdateFlow(apkUrl, apkName, remoteTag))
                .setNegativeButton("Más tarde", null)
                .show();
    }

    private void startUpdateFlow(String apkUrl, String apkName, String tag) {
        if (!isActivityUsable()) return;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O
                && !activity.getPackageManager().canRequestPackageInstalls()) {
            pendingApkUrl = apkUrl;
            pendingApkName = apkName;
            pendingTag = tag;

            new AlertDialog.Builder(activity)
                    .setTitle("Permiso para actualizar")
                    .setMessage("Para descargar e instalar la actualización desde Dgaz, activa «Permitir desde esta fuente» en la siguiente pantalla y vuelve atrás.")
                    .setPositiveButton("Ir a Ajustes", (d, w) -> {
                        try {
                            Intent intent = new Intent(
                                    Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
                                    Uri.parse("package:" + activity.getPackageName())
                            );
                            activity.startActivity(intent);
                        } catch (Exception e) {
                            clearPending();
                            openReleasesFallback();
                        }
                    })
                    .setNegativeButton("Cancelar", (d, w) -> clearPending())
                    .show();
            return;
        }
        downloadAndInstallApk(apkUrl, apkName, tag);
    }

    public void resumePendingUpdateIfAllowed() {
        if (pendingApkUrl == null) return;
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O
                || activity.getPackageManager().canRequestPackageInstalls()) {
            String url = pendingApkUrl;
            String name = pendingApkName;
            String tag = pendingTag;
            clearPending();
            downloadAndInstallApk(url, name, tag);
        }
    }

    private void clearPending() {
        pendingApkUrl = null;
        pendingApkName = null;
        pendingTag = null;
    }

    private void downloadAndInstallApk(final String apkUrl, final String apkName, final String tag) {
        if (!isActivityUsable()) return;

        final AtomicBoolean cancelled = new AtomicBoolean(false);

        int padPx = (int) TypedValue.applyDimension(
                TypedValue.COMPLEX_UNIT_DIP, 20, activity.getResources().getDisplayMetrics()
        );
        LinearLayout box = new LinearLayout(activity);
        box.setOrientation(LinearLayout.VERTICAL);
        box.setPadding(padPx, padPx / 2, padPx, padPx / 2);

        final TextView statusView = new TextView(activity);
        statusView.setText("Descargando Dgaz " + tag + "…");
        statusView.setTextSize(15f);
        box.addView(statusView);

        final ProgressBar progressBar = new ProgressBar(
                activity, null, android.R.attr.progressBarStyleHorizontal
        );
        progressBar.setMax(100);
        progressBar.setIndeterminate(true);
        LinearLayout.LayoutParams pbParams = new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT,
                LinearLayout.LayoutParams.WRAP_CONTENT
        );
        pbParams.topMargin = padPx / 2;
        box.addView(progressBar, pbParams);

        final AlertDialog dialog = new AlertDialog.Builder(activity)
                .setTitle("Actualizando Dgaz")
                .setView(box)
                .setCancelable(false)
                .setNegativeButton("Cancelar", (d, w) -> cancelled.set(true))
                .create();
        dialog.show();

        executor.execute(() -> {
            HttpURLConnection conn = null;
            File outFile = null;
            try {
                String currentUrl = apkUrl;
                int redirects = 0;
                while (true) {
                    URL url = new URL(currentUrl);
                    conn = (HttpURLConnection) url.openConnection();
                    conn.setInstanceFollowRedirects(false);
                    conn.setConnectTimeout(TIMEOUT_MS * 2);
                    conn.setReadTimeout(TIMEOUT_MS * 3);
                    conn.setRequestProperty("User-Agent", USER_AGENT);

                    int code = conn.getResponseCode();
                    if (code == HttpURLConnection.HTTP_MOVED_TEMP
                            || code == HttpURLConnection.HTTP_MOVED_PERM
                            || code == HttpURLConnection.HTTP_SEE_OTHER
                            || code == 307 || code == 308) {
                        if (redirects >= MAX_REDIRECTS) {
                            throw new RuntimeException("Demasiadas redirecciones al descargar.");
                        }
                        String loc = conn.getHeaderField("Location");
                        conn.disconnect();
                        if (loc == null || loc.isEmpty()) {
                            throw new RuntimeException("Redirección vacía.");
                        }
                        currentUrl = loc;
                        redirects++;
                        continue;
                    }
                    if (code < 200 || code >= 300) {
                        throw new RuntimeException("Error HTTP " + code);
                    }
                    break;
                }

                long totalLength = conn.getContentLengthLong();
                File updatesDir = new File(activity.getCacheDir(), "updates");
                if (!updatesDir.exists() && !updatesDir.mkdirs()) {
                    throw new RuntimeException("No se pudo crear carpeta temporal.");
                }
                outFile = new File(updatesDir, "Dgaz-update.apk");

                try (InputStream is = conn.getInputStream();
                     FileOutputStream fos = new FileOutputStream(outFile)) {
                    byte[] buffer = new byte[8192];
                    long downloaded = 0;
                    int read;
                    int lastPercent = -1;
                    while ((read = is.read(buffer)) != -1) {
                        if (cancelled.get()) {
                            break;
                        }
                        fos.write(buffer, 0, read);
                        downloaded += read;
                        if (totalLength > 0) {
                            final int pct = (int) Math.min(100, (downloaded * 100L) / totalLength);
                            if (pct != lastPercent) {
                                lastPercent = pct;
                                activity.runOnUiThread(() -> {
                                    progressBar.setIndeterminate(false);
                                    progressBar.setProgress(pct);
                                    statusView.setText("Descargando Dgaz " + tag + "… " + pct + "%");
                                });
                            }
                        }
                    }
                }

                if (cancelled.get()) {
                    if (outFile.exists()) {
                        outFile.delete();
                    }
                    activity.runOnUiThread(() -> {
                        dismissQuietly(dialog);
                        showToastOnUi("Descarga cancelada.");
                    });
                    return;
                }

                if (outFile.length() <= 0) {
                    throw new RuntimeException("El archivo descargado está vacío.");
                }

                final File readyApk = outFile;
                activity.runOnUiThread(() -> {
                    dismissQuietly(dialog);
                    installApk(readyApk);
                });
            } catch (Exception e) {
                if (outFile != null && outFile.exists()) {
                    outFile.delete();
                }
                activity.runOnUiThread(() -> {
                    dismissQuietly(dialog);
                    showDownloadErrorDialog();
                });
            } finally {
                if (conn != null) {
                    conn.disconnect();
                }
            }
        });
    }

    private void installApk(File apkFile) {
        if (!isActivityUsable()) return;
        try {
            Uri uri = FileProvider.getUriForFile(
                    activity,
                    activity.getPackageName() + ".fileprovider",
                    apkFile
            );
            Intent intent = new Intent(Intent.ACTION_VIEW);
            intent.setDataAndType(uri, "application/vnd.android.package-archive");
            intent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
            activity.startActivity(intent);
        } catch (Exception e) {
            showDownloadErrorDialog();
        }
    }

    private void showDownloadErrorDialog() {
        if (!isActivityUsable()) return;
        new AlertDialog.Builder(activity)
                .setTitle("No se pudo descargar")
                .setMessage("Ha habido un problema descargando la actualización. ¿Quieres abrir la página de descargas en el navegador?")
                .setPositiveButton("Abrir navegador", (d, w) -> openReleasesFallback())
                .setNegativeButton("Cerrar", null)
                .show();
    }

    private void openReleasesFallback() {
        if (!isActivityUsable()) return;
        try {
            activity.startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(GITHUB_RELEASES_PAGE)));
        } catch (Exception ignored) {
            showToastOnUi("No se pudo abrir el navegador.");
        }
    }

    private void showToastOnUi(String message) {
        if (!isActivityUsable()) return;
        activity.runOnUiThread(() -> Toast.makeText(activity, message, Toast.LENGTH_LONG).show());
    }

    private void dismissQuietly(AlertDialog dialog) {
        try {
            if (dialog != null && dialog.isShowing() && isActivityUsable()) {
                dialog.dismiss();
            }
        } catch (Exception ignored) {
        }
    }

    public void shutdown() {
        executor.shutdownNow();
    }
}
