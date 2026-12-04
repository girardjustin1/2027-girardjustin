// Renders macOS app icons exactly as Finder/the Dock shows them, to PNG.
// Usage (from the repo root, on a Mac):
//   swift scripts/render-dock-icons.swift src/assets/dock-icons 256 \
//     claude /Applications/Claude.app figma /Applications/Figma.app ...
import AppKit
let args = CommandLine.arguments
let out = args[1]; let size = CGFloat(Double(args[2])!)
var i = 3
while i + 1 < args.count {
  let slug = args[i], path = args[i+1]; i += 2
  let icon = NSWorkspace.shared.icon(forFile: path)
  let rep = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: Int(size), pixelsHigh: Int(size), bitsPerSample: 8, samplesPerPixel: 4, hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0)!
  rep.size = NSSize(width: size, height: size)
  NSGraphicsContext.saveGraphicsState()
  NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: rep)
  icon.draw(in: NSRect(x: 0, y: 0, width: size, height: size), from: .zero, operation: .copy, fraction: 1)
  NSGraphicsContext.restoreGraphicsState()
  try! rep.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: "\(out)/\(slug).png"))
  print("ok \(slug)")
}
