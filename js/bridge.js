function zoomTo(name) {
  const app = v3d.apps[0]
  const camera = app.camera
  let target = null

  app.scene.traverse(obj => {
    if (obj.name === name) target = obj
  })

  if (!target) {
    console.warn("Target not found:", name)
    return
  }

  const p = target.position.clone()

  camera.position.set(
    p.x + 8,
    p.y + 8,
    p.z + 8
  )

  camera.lookAt(p)
}
