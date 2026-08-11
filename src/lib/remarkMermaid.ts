export function remarkMermaid() {
  return (tree: any) => {
    function walk(node: any) {
      if (!node.children) return;
      for (let i = 0; i < node.children.length; i++) {
        const child = node.children[i];
        if (child.type === 'code' && child.lang === 'mermaid') {
          node.children[i] = {
            type: 'mdxJsxFlowElement',
            name: 'Mermaid',
            attributes: [
              { type: 'mdxJsxAttribute', name: 'chart', value: child.value },
            ],
            children: [],
          };
        } else {
          walk(child);
        }
      }
    }
    walk(tree);
  };
}
