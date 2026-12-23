function render({ model, el }) {
  const x = model.get('x') ?? 0;
  const y = model.get('y') ?? 0;
  const width = model.get('width') ?? 800;
  const height = model.get('height') ?? 400;
  const zoom = model.get('zoom') ?? 0.6;

  const box = document.createElement('div');
  box.style.cssText = `position:relative; overflow:hidden; width:${width}px; max-width:100%; height:${height}px;`;

  const frame = document.createElement('iframe');
  frame.src = model.get('url');
  frame.title = model.get('title') ?? 'Embedded page';
  frame.scrolling = 'no';
  frame.style.cssText = `position:absolute; border:0; max-width:none; left:-${x * zoom}px; top:-${y * zoom}px; width:${model.get('pageWidth') ?? 1200}px; height:${y + height / zoom}px; transform:scale(${zoom}); transform-origin:top left;`;

  box.appendChild(frame);
  el.appendChild(box);
}
export default { render };

// https://claude.ai/share/fd3bd572-5331-48df-a744-4e233e6575c0