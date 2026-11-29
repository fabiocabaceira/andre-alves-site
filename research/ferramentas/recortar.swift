// Recorte de fundo local com Apple Vision (sem custos, sem internet).
// Uso: swift recortar.swift <entrada.jpg> <saida.png> [modo]
// modo: "fundo" (VNGenerateForegroundInstanceMaskRequest, inclui objetos) ou "pessoa" (VNGeneratePersonSegmentationRequest)
import Foundation
import Vision
import CoreImage
import ImageIO
import UniformTypeIdentifiers

let args = CommandLine.arguments
guard args.count >= 3 else { print("uso: recortar <in> <out.png> [fundo|pessoa]"); exit(1) }
let inURL = URL(fileURLWithPath: args[1]); let outURL = URL(fileURLWithPath: args[2])
let modo = args.count > 3 ? args[3] : "fundo"
guard let src = CGImageSourceCreateWithURL(inURL as CFURL, nil),
      let cg = CGImageSourceCreateImageAtIndex(src, 0, nil) else { print("ERRO a ler"); exit(2) }
let ctx = CIContext()
let handler = VNImageRequestHandler(cgImage: cg, options: [:])
var outCI: CIImage?
do {
  if modo == "pessoa" {
    let req = VNGeneratePersonSegmentationRequest()
    req.qualityLevel = .accurate
    req.outputPixelFormat = kCVPixelFormatType_OneComponent8
    try handler.perform([req])
    guard let mask = req.results?.first?.pixelBuffer else { print("SEM PESSOA"); exit(3) }
    let orig = CIImage(cgImage: cg)
    var m = CIImage(cvPixelBuffer: mask)
    m = m.transformed(by: CGAffineTransform(scaleX: orig.extent.width / m.extent.width, y: orig.extent.height / m.extent.height))
    let clear = CIImage(color: .clear).cropped(to: orig.extent)
    outCI = orig.applyingFilter("CIBlendWithMask", parameters: [kCIInputBackgroundImageKey: clear, kCIInputMaskImageKey: m])
  } else {
    let req = VNGenerateForegroundInstanceMaskRequest()
    try handler.perform([req])
    guard let res = req.results?.first else { print("SEM PRIMEIRO PLANO"); exit(3) }
    let pb = try res.generateMaskedImage(ofInstances: res.allInstances, from: handler, croppedToInstancesExtent: false)
    outCI = CIImage(cvPixelBuffer: pb)
    print("instancias:", res.allInstances.count)
  }
} catch { print("ERRO Vision: \(error)"); exit(4) }
guard let img = outCI, let outCG = ctx.createCGImage(img, from: img.extent) else { exit(5) }
guard let dest = CGImageDestinationCreateWithURL(outURL as CFURL, UTType.png.identifier as CFString, 1, nil) else { exit(6) }
CGImageDestinationAddImage(dest, outCG, nil); CGImageDestinationFinalize(dest)
print("ok", outCG.width, "x", outCG.height)
