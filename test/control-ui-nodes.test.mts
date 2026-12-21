import assert from "node:assert/strict";
import { test } from "node:test";
import { bindOwnedThemeNodes as bindLobster } from "../plugins/lobster-theme/src/control-ui-nodes.ts";
import { bindOwnedThemeNodes as bindRedHat } from "../plugins/redhat-theme/src/control-ui-nodes.ts";

function createHost() {
  const children: ThemeNode[] = [];
  class ThemeNode {
    id: string;
    constructor(id: string) {
      this.id = id;
    }
    remove() {
      const index = children.indexOf(this);
      if (index !== -1) children.splice(index, 1);
    }
    replaceWith(next: ThemeNode) {
      const index = children.indexOf(this);
      assert.notEqual(index, -1);
      children[index] = next;
    }
  }
  const host = {
    getElementById: (id: string) => children.find((node) => node.id === id) ?? null,
    head: { append: (node: ThemeNode) => children.push(node) },
  };
  return { children, host, ThemeNode };
}

for (const [theme, bind] of [["lobster", bindLobster], ["redhat", bindRedHat]] as const) {
  test(`${theme} reload preserves the new nodes and their position`, () => {
    const { children, host, ThemeNode } = createHost();
    const fonts = () => new ThemeNode(`${theme}-theme-fonts`);
    const artwork = () => new ThemeNode(`${theme}-theme-artwork`);
    const disposeFirst = bind(host, fonts(), artwork());
    const other = new ThemeNode("other-plugin");
    host.head.append(other);

    const link = fonts();
    const style = artwork();
    const disposeNext = bind(host, link, style);
    assert.equal(children[0], link);
    assert.equal(children[1], style);
    disposeFirst();
    assert.deepEqual(children, [link, style, other]);
    disposeNext();
    assert.deepEqual(children, [other]);
  });

  test(`${theme} disposal without a reload removes both nodes`, () => {
    const { children, host, ThemeNode } = createHost();
    const dispose = bind(host, new ThemeNode("fonts"), new ThemeNode("artwork"));
    assert.deepEqual(children.map((node) => node.id), ["fonts", "artwork"]);
    dispose();
    assert.deepEqual(children, []);
  });
}
