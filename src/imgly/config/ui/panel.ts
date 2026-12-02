/**
 * Panel Configuration - Inspector Panel and Custom Panels
 *
 * Configure panel positioning (start/end) and floating state.
 * Register custom panels with the builder API.
 *
 * @see https://img.ly/docs/cesdk/js/user-interface/ui-extensions/create-custom-panel-d87b83/
 */

import type CreativeEditorSDK from '@cesdk/cesdk-js';

/**
 * Configure panel positioning and behavior.
 *
 * @param cesdk - The CreativeEditorSDK instance to configure
 */
export function setupPanels(cesdk: CreativeEditorSDK): void {
  // ============================================================================
  // PANEL POSITION & FLOATING
  // ============================================================================
  // Position: 'left' | 'right' (default: inspector=right, assetLibrary=left)
  // Floating: true (float over canvas) | false (push canvas, default)

  // cesdk.panels.configure('ly.img.panel.inspector', { slot: ({ layout }) => layout === 'compact' ? 'ly.img.panels.bottom' : 'ly.img.panels.start' });
  // cesdk.panels.configure('ly.img.panel.assetLibrary', { slot: ({ layout }) => layout === 'compact' ? 'ly.img.panels.bottom' : 'ly.img.panels.end' });
  // cesdk.panels.configure('ly.img.panel.inspector', { floating: true });
  // cesdk.panels.configure('ly.img.panel.assetLibrary', { floating: true });

  // Suppress unused variable warning (remove when uncommenting code above)
  void cesdk;
}
