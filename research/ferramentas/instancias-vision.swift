import Vision
import CoreImage
import AppKit
let args = CommandLine.arguments
let url = URL(fileURLWithPath: args[1]); let outDir = args[2]
let h = VNImageRequestHandler(url: url)
let req = VNGenerateForegroundInstanceMaskRequest()
try h.perform([req])
guard let r = req.results?.first else { print("sem resultados"); exit(1) }
print("instancias:", r.allInstances.map{$0})
let ctx = CIContext()
for i in r.allInstances {
  let buf = try r.generateScaledMaskForImage(forInstances: IndexSet(integer: i), from: h)
  let ci = CIImage(cvPixelBuffer: buf)
  let cg = ctx.createCGImage(ci, from: ci.extent)!
  let rep = NSBitmapImageRep(cgImage: cg)
  try rep.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: "\(outDir)/mask-\(i).png"))
}
// raw low-res instance map
let m = r.instanceMask
CVPixelBufferLockBaseAddress(m, .readOnly)
print("mapa", CVPixelBufferGetWidth(m), CVPixelBufferGetHeight(m))
