package com.dietadigestiva.quimio;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.graphics.Color;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.print.PrintAttributes;
import android.print.PrintDocumentAdapter;
import android.print.PrintManager;
import android.util.Base64;
import android.view.View;
import android.view.Window;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.webkit.JavascriptInterface;
import android.webkit.JsResult;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.LinearLayout;
import android.widget.Toast;
import android.window.OnBackInvokedDispatcher;

import androidx.core.content.FileProvider;
import androidx.core.view.WindowCompat;
import androidx.webkit.WebViewAssetLoader;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;

public class MainActivity extends Activity {

    private static final String PREFS_NAME = "dieta_quimio_native";
    private static final String KEY_STATE_JSON = "state_json";
    private static final int REQUEST_IMPORT_JSON = 1001;
    private static final String APP_URL = "https://appassets.androidplatform.net/assets/index.html";

    private WebView webView;
    private WebViewAssetLoader assetLoader;
    private AppUpdater appUpdater;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        LinearLayout root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setBackgroundColor(Color.parseColor("#FAF9F6"));

        View topSpacer = new View(this);
        topSpacer.setBackgroundColor(Color.parseColor("#1F544F"));
        root.addView(topSpacer, new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT, 0
        ));

        webView = new WebView(this);
        webView.setBackgroundColor(Color.parseColor("#FAF9F6"));
        LinearLayout.LayoutParams webParams = new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT, 0, 1f
        );
        root.addView(webView, webParams);

        View bottomSpacer = new View(this);
        bottomSpacer.setBackgroundColor(Color.WHITE);
        root.addView(bottomSpacer, new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT, 0
        ));

        setContentView(root);
        WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
        configureSystemBars();
        applyWindowInsets(root, topSpacer, bottomSpacer);
        configureWebView();

        appUpdater = new AppUpdater(this);
        appUpdater.checkForUpdates(false);

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(
                    OnBackInvokedDispatcher.PRIORITY_DEFAULT,
                    this::handleBackAction
            );
        }

        if (savedInstanceState != null) {
            webView.restoreState(savedInstanceState);
        } else {
            webView.loadUrl(APP_URL);
        }
    }

    @SuppressWarnings("deprecation")
    private void configureSystemBars() {
        Window window = getWindow();
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.VANILLA_ICE_CREAM) {
            window.setStatusBarColor(Color.parseColor("#1F544F"));
            window.setNavigationBarColor(Color.WHITE);
        }
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            View decor = window.peekDecorView();
            WindowInsetsController controller = decor != null ? window.getInsetsController() : null;
            if (controller != null) {
                controller.setSystemBarsAppearance(
                        WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS,
                        WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS
                                | WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS
                );
            }
        } else if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            int flags = window.getDecorView().getSystemUiVisibility();
            flags |= View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
            flags &= ~View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR;
            window.getDecorView().setSystemUiVisibility(flags);
        }
    }

    @SuppressWarnings("deprecation")
    private void applyWindowInsets(View root, View topSpacer, View bottomSpacer) {
        root.setOnApplyWindowInsetsListener((view, insets) -> {
            int left;
            int top;
            int right;
            int bottom;

            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
                Insets status = insets.getInsets(WindowInsets.Type.statusBars());
                Insets navIme = insets.getInsets(WindowInsets.Type.navigationBars() | WindowInsets.Type.ime());
                Insets sys = insets.getInsets(WindowInsets.Type.systemBars());
                left = sys.left;
                top = status.top;
                right = sys.right;
                bottom = navIme.bottom;
            } else {
                left = insets.getSystemWindowInsetLeft();
                top = insets.getSystemWindowInsetTop();
                right = insets.getSystemWindowInsetRight();
                bottom = insets.getSystemWindowInsetBottom();
            }

            LinearLayout.LayoutParams topParams = (LinearLayout.LayoutParams) topSpacer.getLayoutParams();
            if (topParams.height != top) {
                topParams.height = top;
                topSpacer.setLayoutParams(topParams);
            }

            LinearLayout.LayoutParams bottomParams = (LinearLayout.LayoutParams) bottomSpacer.getLayoutParams();
            if (bottomParams.height != bottom) {
                bottomParams.height = bottom;
                bottomSpacer.setLayoutParams(bottomParams);
            }

            view.setPadding(left, 0, right, 0);
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
                return WindowInsets.CONSUMED;
            }
            return insets.consumeSystemWindowInsets();
        });
    }

    private void configureWebView() {
        assetLoader = new WebViewAssetLoader.Builder()
                .addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this))
                .build();

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setMediaPlaybackRequiresUserGesture(true);
        settings.setTextZoom(100);
        settings.setSupportZoom(false);
        settings.setUseWideViewPort(true);
        settings.setLoadWithOverviewMode(true);

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                return assetLoader.shouldInterceptRequest(request.getUrl());
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                if (uri != null && "appassets.androidplatform.net".equals(uri.getHost())) {
                    return false;
                }
                if (uri != null) {
                    try {
                        startActivity(new Intent(Intent.ACTION_VIEW, uri));
                    } catch (Exception ignored) {
                    }
                }
                return true;
            }
        });

        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onJsAlert(WebView view, String url, String message, JsResult result) {
                new AlertDialog.Builder(MainActivity.this)
                        .setTitle("Dgaz")
                        .setMessage(message)
                        .setPositiveButton("Aceptar", (dialog, which) -> result.confirm())
                        .setOnCancelListener(dialog -> result.cancel())
                        .show();
                return true;
            }

            @Override
            public boolean onJsConfirm(WebView view, String url, String message, JsResult result) {
                new AlertDialog.Builder(MainActivity.this)
                        .setTitle("Confirmar")
                        .setMessage(message)
                        .setPositiveButton("Aceptar", (dialog, which) -> result.confirm())
                        .setNegativeButton("Cancelar", (dialog, which) -> result.cancel())
                        .setOnCancelListener(dialog -> result.cancel())
                        .show();
                return true;
            }
        });

        webView.addJavascriptInterface(new AndroidBridge(), "AndroidBridge");
    }

    private void handleBackAction() {
        if (webView == null) {
            finish();
            return;
        }
        webView.evaluateJavascript(
                "(function(){ return (window.__onAndroidBack && window.__onAndroidBack()) ? 'handled' : 'exit'; })()",
                value -> {
                    if (!"\"handled\"".equals(value)) {
                        finish();
                    }
                }
        );
    }

    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.TIRAMISU) {
            handleBackAction();
        } else {
            super.onBackPressed();
        }
    }

    @Override
    protected void onSaveInstanceState(Bundle outState) {
        super.onSaveInstanceState(outState);
        if (webView != null) {
            webView.saveState(outState);
        }
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (requestCode == REQUEST_IMPORT_JSON && resultCode == RESULT_OK && data != null && data.getData() != null) {
            Uri uri = data.getData();
            try (InputStream is = getContentResolver().openInputStream(uri);
                 ByteArrayOutputStream bos = new ByteArrayOutputStream()) {
                if (is == null) {
                    Toast.makeText(this, "No se pudo abrir el archivo.", Toast.LENGTH_SHORT).show();
                    return;
                }
                byte[] buffer = new byte[4096];
                int read;
                while ((read = is.read(buffer)) != -1) {
                    bos.write(buffer, 0, read);
                }
                String b64 = Base64.encodeToString(bos.toByteArray(), Base64.NO_WRAP);
                String js = "window.__onAndroidImportJson && window.__onAndroidImportJson('" + b64 + "');";
                webView.post(() -> webView.evaluateJavascript(js, null));
            } catch (Exception e) {
                Toast.makeText(this, "Error al leer la copia JSON.", Toast.LENGTH_SHORT).show();
            }
        }
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (appUpdater != null) {
            appUpdater.resumePendingUpdateIfAllowed();
        }
    }

    @Override
    protected void onDestroy() {
        if (appUpdater != null) {
            appUpdater.shutdown();
            appUpdater = null;
        }
        if (webView != null) {
            webView.destroy();
            webView = null;
        }
        super.onDestroy();
    }

    private class AndroidBridge {

        @JavascriptInterface
        public boolean isAndroidApp() {
            return true;
        }

        @JavascriptInterface
        public String getAppVersion() {
            return appUpdater != null ? appUpdater.getInstalledVersionName() : "1.1.0";
        }

        @JavascriptInterface
        public void checkForUpdates() {
            if (appUpdater != null) {
                appUpdater.checkForUpdates(true);
            }
        }

        @JavascriptInterface
        public void saveNativeState(String json) {
            if (json == null) return;
            SharedPreferences prefs = getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
            prefs.edit().putString(KEY_STATE_JSON, json).apply();
        }

        @JavascriptInterface
        public String loadNativeState() {
            SharedPreferences prefs = getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
            String raw = prefs.getString(KEY_STATE_JSON, "");
            return raw != null ? raw : "";
        }

        @JavascriptInterface
        public void printDocument(String jobName) {
            final String safeName = (jobName == null || jobName.trim().isEmpty())
                    ? "Dgaz"
                    : jobName.trim();
            runOnUiThread(() -> {
                if (webView == null) return;
                PrintManager printManager = (PrintManager) getSystemService(Context.PRINT_SERVICE);
                if (printManager == null) {
                    Toast.makeText(MainActivity.this, "Impresión no disponible en este dispositivo.", Toast.LENGTH_SHORT).show();
                    return;
                }
                PrintDocumentAdapter adapter = webView.createPrintDocumentAdapter(safeName);
                printManager.print(safeName, adapter, new PrintAttributes.Builder().build());
            });
        }

        @JavascriptInterface
        public void shareText(String title, String text) {
            final String safeTitle = (title == null || title.trim().isEmpty()) ? "Compartir resumen" : title;
            final String safeText = text == null ? "" : text;
            runOnUiThread(() -> {
                Intent intent = new Intent(Intent.ACTION_SEND);
                intent.setType("text/plain");
                intent.putExtra(Intent.EXTRA_SUBJECT, safeTitle);
                intent.putExtra(Intent.EXTRA_TEXT, safeText);
                startActivity(Intent.createChooser(intent, safeTitle));
            });
        }

        @JavascriptInterface
        public void shareFile(String filename, String content, String mimeType) {
            final String safeBase = new File(filename == null ? "export.txt" : filename).getName();
            final String safeName = safeBase.isEmpty() ? "export.txt" : safeBase;
            final String safeContent = content == null ? "" : content;
            final String safeMime = (mimeType == null || mimeType.trim().isEmpty()) ? "text/plain" : mimeType;

            runOnUiThread(() -> {
                try {
                    File exportsDir = new File(getCacheDir(), "exports");
                    if (!exportsDir.exists() && !exportsDir.mkdirs()) {
                        Toast.makeText(MainActivity.this, "No se pudo crear el archivo temporal.", Toast.LENGTH_SHORT).show();
                        return;
                    }
                    File outFile = new File(exportsDir, safeName);
                    try (FileOutputStream fos = new FileOutputStream(outFile)) {
                        fos.write(safeContent.getBytes(StandardCharsets.UTF_8));
                    }
                    Uri uri = FileProvider.getUriForFile(
                            MainActivity.this,
                            getPackageName() + ".fileprovider",
                            outFile
                    );
                    Intent shareIntent = new Intent(Intent.ACTION_SEND);
                    shareIntent.setType(safeMime);
                    shareIntent.putExtra(Intent.EXTRA_STREAM, uri);
                    shareIntent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                    startActivity(Intent.createChooser(shareIntent, "Compartir " + safeName));
                } catch (Exception e) {
                    Toast.makeText(MainActivity.this, "No se pudo compartir el archivo.", Toast.LENGTH_SHORT).show();
                }
            });
        }

        @JavascriptInterface
        public void requestImportJson() {
            runOnUiThread(() -> {
                try {
                    Intent intent = new Intent(Intent.ACTION_OPEN_DOCUMENT);
                    intent.addCategory(Intent.CATEGORY_OPENABLE);
                    intent.setType("*/*");
                    intent.putExtra(Intent.EXTRA_MIME_TYPES, new String[]{"application/json", "text/plain"});
                    startActivityForResult(intent, REQUEST_IMPORT_JSON);
                } catch (Exception e) {
                    Toast.makeText(MainActivity.this, "No se pudo abrir el selector de archivos.", Toast.LENGTH_SHORT).show();
                }
            });
        }
    }
}
