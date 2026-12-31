package com.lingobuddies.petitfrancais;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.print.PrintAttributes;
import android.print.PrintManager;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowInsets;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.util.Collections;
import java.util.HashMap;
import java.util.Map;

/** Shows the lessons, which are packed inside the app. Nothing is ever loaded from the internet. */
public class MainActivity extends Activity {
    /** A made-up address, reserved by Google for files inside an app. Changing it would lose children's saved stars. */
    private static final String HOST = "appassets.androidplatform.net";
    private static final String START = "https://" + HOST + "/french-kids/petit-francais.html";

    private WebView web;

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        web = new WebView(this);
        web.setBackgroundColor(getColor(R.color.sky));
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        web.setWebViewClient(new SiteClient());
        web.addJavascriptInterface(new Bridge(), "LingoApp");

        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(getColor(R.color.sky));
        root.addView(web);
        root.setOnApplyWindowInsetsListener(MainActivity::keepClearOfBars);
        setContentView(root);

        if (state == null || web.restoreState(state) == null) web.loadUrl(START);
    }

    /** Android 15 and later draw apps behind the status bar, the navigation bar and the camera hole. */
    private static WindowInsets keepClearOfBars(View v, WindowInsets in) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            Insets i = in.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
            v.setPadding(i.left, i.top, i.right, i.bottom);
            return WindowInsets.CONSUMED;
        }
        v.setPadding(in.getSystemWindowInsetLeft(), in.getSystemWindowInsetTop(),
                in.getSystemWindowInsetRight(), in.getSystemWindowInsetBottom());
        return in.consumeSystemWindowInsets();
    }

    /** Back closes a story or goes to the previous screen, and leaves the app from the home screen. */
    @Override
    public void onBackPressed() {
        String url = web == null ? null : web.getUrl();
        String part = url == null ? null : Uri.parse(url).getFragment();
        boolean home = url == null || (url.startsWith(START) && (part == null || part.isEmpty()));
        // Asked of the page, because web.canGoBack() leaves out screens the child reached without a tap.
        if (home) super.onBackPressed();
        else web.evaluateJavascript("history.length > 1 ? history.back() : location.replace('" + START + "')", null);
    }

    @Override
    protected void onPause() {
        if (web != null) {
            web.evaluateJavascript("typeof stopAudio === 'function' && stopAudio()", null);
            web.onPause();
        }
        super.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (web != null) web.onResume();
    }

    @Override
    protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        if (web != null) web.saveState(out);
    }

    @Override
    protected void onDestroy() {
        if (web != null) web.destroy();
        super.onDestroy();
    }

    /** Lets the page print a certificate, which a web view can't do alone. */
    private final class Bridge {
        @JavascriptInterface
        public void print() {
            runOnUiThread(() -> {
                String name = getString(R.string.certificate);
                getSystemService(PrintManager.class)
                        .print(name, web.createPrintDocumentAdapter(name), new PrintAttributes.Builder().build());
            });
        }
    }

    private final class SiteClient extends WebViewClient {
        /** Children can't leave the app: links to anywhere else do nothing. */
        @Override
        public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
            return !HOST.equals(r.getUrl().getHost());
        }

        @Override
        public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
            String scheme = r.getUrl().getScheme();
            if ("data".equals(scheme) || "blob".equals(scheme)) return null;
            String path = r.getUrl().getPath();
            if (HOST.equals(r.getUrl().getHost()) && path != null) {
                try {
                    Map<String, String> headers = new HashMap<>();
                    headers.put("Cache-Control", "no-cache");  // so an app update shows its new pages
                    return new WebResourceResponse(type(path), text(path) ? "utf-8" : null, 200, "OK", headers,
                            getAssets().open("site" + path));
                } catch (IOException missing) { /* answered with 404 below */ }
            }
            return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found",
                    Collections.emptyMap(), new ByteArrayInputStream(new byte[0]));
        }

        /** The system can stop the page to free memory. Start again instead of crashing; stars are already saved. */
        @Override
        public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
            if (v == web) {
                ((ViewGroup) v.getParent()).removeView(v);
                web = null;  // a web view without its page must not be used again
                v.destroy();
                recreate();
            }
            return true;
        }
    }

    private static boolean text(String p) {
        return p.endsWith(".html") || p.endsWith(".js") || p.endsWith(".svg");
    }

    private static String type(String p) {
        if (p.endsWith(".html")) return "text/html";
        if (p.endsWith(".js")) return "text/javascript";
        if (p.endsWith(".mp3")) return "audio/mpeg";
        if (p.endsWith(".woff2")) return "font/woff2";
        if (p.endsWith(".svg")) return "image/svg+xml";
        if (p.endsWith(".png")) return "image/png";
        return "application/octet-stream";
    }
}
