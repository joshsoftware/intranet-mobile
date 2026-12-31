package com.joshsoftware.intranet;

import com.facebook.react.ReactActivity;
import com.facebook.react.ReactActivityDelegate;
import com.facebook.react.defaults.DefaultNewArchitectureEntryPoint;
import com.facebook.react.defaults.DefaultReactActivityDelegate;

import android.os.Build;
import android.os.Bundle;
import android.util.TypedValue;
import android.view.View;
import androidx.annotation.NonNull;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsAnimationCompat;
import androidx.core.view.WindowInsetsCompat;
import com.zoontek.rnbootsplash.RNBootSplash;
import java.util.List;

public class MainActivity extends ReactActivity {

  /**
   * Returns the name of the main component registered from JavaScript. This is used to schedule
   * rendering of the component.
   */
  @Override
  protected String getMainComponentName() {
    return "Intranet";
  }

  /**
   * Returns the instance of the {@link ReactActivityDelegate}. Here we use a util class {@link
   * DefaultReactActivityDelegate} which allows you to easily enable Fabric and Concurrent React
   * (aka React 18) with two boolean flags.
   */
  @Override
  protected ReactActivityDelegate createReactActivityDelegate() {
    return new DefaultReactActivityDelegate(
        this,
        getMainComponentName(),
        // If you opted-in for the New Architecture, we enable the Fabric Renderer.
        DefaultNewArchitectureEntryPoint.getFabricEnabled());
  }

  @Override
  protected void onCreate(Bundle savedInstanceState) {
    RNBootSplash.init(this, R.style.BootTheme);
    super.onCreate(null);
    if (Build.VERSION.SDK_INT >= 35) {
      final View contentView = findViewById(android.R.id.content);
      if (contentView != null) {
        final int minDockedKeyboardPx = (int) TypedValue.applyDimension(
            TypedValue.COMPLEX_UNIT_DIP, 100, getResources().getDisplayMetrics());
        final boolean[] isImeAnimating = {false};
        final boolean[] isImeTransitionPending = {false};
        final boolean[] activeDockedIme = {false};
        final int[] targetBottomPadding = {0};

        // Sync contentView bottom padding frame-by-frame with IME open/close animations
        // so modals glide smoothly instead of jumping ahead of the keyboard.
        ViewCompat.setWindowInsetsAnimationCallback(
            contentView,
            new WindowInsetsAnimationCompat.Callback(
                WindowInsetsAnimationCompat.Callback.DISPATCH_MODE_CONTINUE_ON_SUBTREE) {
              @Override
              public void onPrepare(@NonNull WindowInsetsAnimationCompat animation) {
                if ((animation.getTypeMask() & WindowInsetsCompat.Type.ime()) != 0) {
                  isImeTransitionPending[0] = true;
                  contentView.post(() -> {
                    if (isImeTransitionPending[0] && !isImeAnimating[0]) {
                      isImeTransitionPending[0] = false;
                      if (contentView.getPaddingBottom() != targetBottomPadding[0]) {
                        contentView.setPadding(
                            contentView.getPaddingLeft(),
                            contentView.getPaddingTop(),
                            contentView.getPaddingRight(),
                            targetBottomPadding[0]);
                      }
                    }
                  });
                }
              }

              @NonNull
              @Override
              public WindowInsetsAnimationCompat.BoundsCompat onStart(
                  @NonNull WindowInsetsAnimationCompat animation,
                  @NonNull WindowInsetsAnimationCompat.BoundsCompat bounds) {
                if ((animation.getTypeMask() & WindowInsetsCompat.Type.ime()) != 0) {
                  isImeTransitionPending[0] = false;
                  isImeAnimating[0] = true;
                  WindowInsetsCompat currentInsets = ViewCompat.getRootWindowInsets(contentView);
                  int navBottom = currentInsets != null
                      ? currentInsets.getInsets(WindowInsetsCompat.Type.navigationBars()).bottom
                      : 0;
                  activeDockedIme[0] =
                      contentView.getPaddingBottom() > 0
                          || (bounds.getUpperBound().bottom - navBottom) >= minDockedKeyboardPx;
                }
                return super.onStart(animation, bounds);
              }

              @NonNull
              @Override
              public WindowInsetsCompat onProgress(
                  @NonNull WindowInsetsCompat insets,
                  @NonNull List<WindowInsetsAnimationCompat> runningAnimations) {
                if (!isImeAnimating[0] || !activeDockedIme[0]) {
                  return insets;
                }
                Insets imeInsets = insets.getInsets(WindowInsetsCompat.Type.ime());
                Insets navInsets = insets.getInsets(WindowInsetsCompat.Type.navigationBars());
                int bottomPadding = imeInsets.bottom > navInsets.bottom ? imeInsets.bottom : 0;
                if (contentView.getPaddingBottom() != bottomPadding) {
                  contentView.setPadding(
                      contentView.getPaddingLeft(),
                      contentView.getPaddingTop(),
                      contentView.getPaddingRight(),
                      bottomPadding);
                }
                return insets;
              }

              @Override
              public void onEnd(@NonNull WindowInsetsAnimationCompat animation) {
                if ((animation.getTypeMask() & WindowInsetsCompat.Type.ime()) != 0) {
                  isImeAnimating[0] = false;
                  isImeTransitionPending[0] = false;
                  activeDockedIme[0] = false;
                  if (contentView.getPaddingBottom() != targetBottomPadding[0]) {
                    contentView.setPadding(
                        contentView.getPaddingLeft(),
                        contentView.getPaddingTop(),
                        contentView.getPaddingRight(),
                        targetBottomPadding[0]);
                  }
                }
              }
            });

        // Edge-to-edge enforcement on API 35+ prevents adjustResize from shrinking
        // android.R.id.content for docked IMEs; mirror adjustResize for docked keyboards.
        ViewCompat.setOnApplyWindowInsetsListener(contentView, (v, windowInsets) -> {
          Insets imeInsets = windowInsets.getInsets(WindowInsetsCompat.Type.ime());
          Insets navInsets = windowInsets.getInsets(WindowInsetsCompat.Type.navigationBars());
          boolean isDockedIme =
              windowInsets.isVisible(WindowInsetsCompat.Type.ime())
                  && (imeInsets.bottom - navInsets.bottom) >= minDockedKeyboardPx;
          int bottomPadding = isDockedIme ? Math.max(0, imeInsets.bottom) : 0;
          targetBottomPadding[0] = bottomPadding;
          if (!isImeAnimating[0] && !isImeTransitionPending[0]) {
            if (v.getPaddingBottom() != bottomPadding) {
              v.setPadding(v.getPaddingLeft(), v.getPaddingTop(), v.getPaddingRight(), bottomPadding);
            }
          }
          return windowInsets;
        });
      }
    }
  }
}
