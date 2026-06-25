
figma.showUI(__html__, { width: 400, height: 300 })


figma.ui.onmessage = (msg) => {
  if (msg.type === 'hello') {
    figma.notify('Hello World da CraftCode! 🚀')

    figma.ui.postMessage({
      type: 'hello-reply',
      text: 'Hello World! Il backend ha risposto con successo.',
    })
  }
}