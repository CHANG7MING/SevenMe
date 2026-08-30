"use client";

import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Highlight from "@tiptap/extension-highlight";
import { TableKit } from "@tiptap/extension-table";
import Placeholder from "@tiptap/extension-placeholder";
import { Extension } from "@tiptap/core";
import { TextStyleKit } from "@tiptap/extension-text-style";
import {
  BoldOutlined,
  CodeOutlined,
  CommentOutlined,
  FontColorsOutlined,
  ItalicOutlined,
  LinkOutlined,
  MinusOutlined,
  OrderedListOutlined,
  PaperClipOutlined,
  PictureOutlined,
  PlusCircleOutlined,
  RedoOutlined,
  StrikethroughOutlined,
  UnderlineOutlined,
  UndoOutlined,
  UnorderedListOutlined,
  UserAddOutlined,
  TableOutlined,
  HighlightOutlined,
  SmileOutlined,
} from "@ant-design/icons";
import { useState, type Dispatch, type ReactNode, type SetStateAction } from "react";

type OutlineItem = { level: number; text: string; position: number };
type Palette = "text" | "highlight" | null;

const textColors = ["#171719", "#d4380d", "#d46b08", "#d4b106", "#389e0d", "#08979c", "#1677ff", "#531dab", "#c41d7f"];
const highlightColors = ["#fff1a8", "#ffd8bf", "#ffccc7", "#d9f7be", "#b5f5ec", "#bae0ff", "#d3adf7", "#ffd6e7"];
const emojis = ["😀", "😄", "😂", "🥹", "😊", "😍", "🤔", "😎", "🥳", "😭", "😡", "👍", "👏", "🙏", "💪", "🎉", "❤️", "🔥", "✨", "✅", "📌", "💡", "🚀", "📷"];

type ArticleEditorProps = {
  content: string;
  onContentChange: (title: string, html: string, text: string) => void;
};

const TitleEnterBehavior = Extension.create({
  name: "titleEnterBehavior",
  addKeyboardShortcuts() {
    return {
      Enter: () => this.editor.isActive("heading", { level: 1 })
        ? this.editor.chain().splitBlock().setParagraph().run()
        : false,
    };
  },
});

function editorOutline(editor: NonNullable<ReturnType<typeof useEditor>>) {
  const items: OutlineItem[] = [];
  editor.state.doc.descendants((node, position) => {
    if (node.type.name === "heading") items.push({ level: node.attrs.level, text: node.textContent, position });
  });
  return items.filter((item) => item.text.trim());
}

function updateOutline(setter: Dispatch<SetStateAction<OutlineItem[]>>, editor: NonNullable<ReturnType<typeof useEditor>>) {
  const next = editorOutline(editor);
  setter((current) => current.length === next.length && current.every((item, index) => item.level === next[index].level && item.text === next[index].text && item.position === next[index].position) ? current : next);
}

export default function ArticleEditor({ content, onContentChange }: ArticleEditorProps) {
  const [outline, setOutline] = useState<OutlineItem[]>([]);
  const [insertOpen, setInsertOpen] = useState(false);
  const [palette, setPalette] = useState<Palette>(null);
  const [emojiOpen, setEmojiOpen] = useState(false);
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [StarterKit.configure({ heading: { levels: [1, 2, 3] } }), Image, Highlight.configure({ multicolor: true }), TextStyleKit, TableKit, Placeholder.configure({ placeholder: ({ node }) => node.type.name === "heading" && node.attrs.level === 1 ? "请输入标题" : "请输入正文…" }), TitleEnterBehavior],
    content,
    editorProps: { attributes: { class: "studio-tiptap-content" } },
    onCreate: ({ editor: current }) => updateOutline(setOutline, current),
    onUpdate: ({ editor: current }) => {
      updateOutline(setOutline, current);
      const container = document.createElement("div");
      container.innerHTML = current.getHTML();
      const titleNode = container.querySelector(":scope > h1");
      const title = titleNode?.textContent?.trim() ?? "";
      titleNode?.remove();
      onContentChange(title, container.innerHTML, container.textContent?.trim() ?? "");
    },
  });

  const setLink = () => {
    if (!editor) return;
    const previous = editor.getAttributes("link").href as string | undefined;
    const href = window.prompt("输入链接地址", previous ?? "https://");
    if (href === null) return;
    if (!href.trim()) editor.chain().focus().unsetLink().run();
    else editor.chain().focus().extendMarkRange("link").setLink({ href: href.trim() }).run();
  };

  const insertImage = () => {
    const src = window.prompt("输入图片地址", "https://");
    if (src?.trim()) editor?.chain().focus().setImage({ src: src.trim() }).run();
    setInsertOpen(false);
  };

  const insertLinkedText = (kind: "attachment" | "mention") => {
    const label = window.prompt(kind === "mention" ? "输入提及名称" : "输入附件名称");
    if (!label?.trim()) return;
    const href = window.prompt("输入链接地址", "https://");
    if (!href?.trim() || !editor) return;
    editor.chain().focus().insertContent({ type: "text", text: kind === "mention" ? `@${label.trim()}` : label.trim(), marks: [{ type: "link", attrs: { href: href.trim(), target: "_blank", rel: "noopener noreferrer" } }] }).insertContent(" ").run();
    setInsertOpen(false);
  };

  const button = (label: string, active: boolean, action: () => void, icon: ReactNode) => (
    <button type="button" className={active ? "is-active" : ""} aria-label={label} title={label} onClick={action}>{icon}</button>
  );

  return (
    <div className="studio-document-editor">
      <div className="studio-editor-toolbar" aria-label="文章格式工具栏">
        <div className="studio-insert-control">
          <button type="button" className={insertOpen ? "is-active" : ""} aria-label="插入内容" title="插入内容" onClick={() => { setPalette(null); setEmojiOpen(false); setInsertOpen((value) => !value); }}><PlusCircleOutlined /></button>
        </div>
        {button("撤销", false, () => editor?.chain().focus().undo().run(), <UndoOutlined />)}
        {button("重做", false, () => editor?.chain().focus().redo().run(), <RedoOutlined />)}
        <span />
        <select aria-label="段落样式" value={editor?.isActive("heading", { level: 1 }) ? "1" : editor?.isActive("heading", { level: 2 }) ? "2" : editor?.isActive("heading", { level: 3 }) ? "3" : "0"} onChange={(event) => {
          const level = Number(event.target.value);
          if (!editor) return;
          if (level === 0) editor.chain().focus().setParagraph().run();
          else editor.chain().focus().toggleHeading({ level: level as 1 | 2 | 3 }).run();
        }}><option value="0">正文</option><option value="1">标题 1</option><option value="2">标题 2</option><option value="3">标题 3</option></select>
        {button("加粗", Boolean(editor?.isActive("bold")), () => editor?.chain().focus().toggleBold().run(), <BoldOutlined />)}
        {button("斜体", Boolean(editor?.isActive("italic")), () => editor?.chain().focus().toggleItalic().run(), <ItalicOutlined />)}
        {button("删除线", Boolean(editor?.isActive("strike")), () => editor?.chain().focus().toggleStrike().run(), <StrikethroughOutlined />)}
        {button("下划线", Boolean(editor?.isActive("underline")), () => editor?.chain().focus().toggleUnderline().run(), <UnderlineOutlined />)}
        <div className="studio-color-control">
          <button type="button" className={palette === "text" ? "is-active" : ""} aria-label="字体颜色" title="字体颜色" onClick={() => { setInsertOpen(false); setEmojiOpen(false); setPalette((value) => value === "text" ? null : "text"); }}><FontColorsOutlined /></button>
          {palette === "text" && <div className="studio-color-palette"><strong>字体颜色</strong><div>{textColors.map((color) => <button type="button" key={color} aria-label={`字体颜色 ${color}`} style={{ backgroundColor: color }} onClick={() => { editor?.chain().focus().setColor(color).run(); setPalette(null); }} />)}</div><button type="button" onClick={() => { editor?.chain().focus().unsetColor().run(); setPalette(null); }}>清除字体颜色</button></div>}
        </div>
        <div className="studio-color-control">
          <button type="button" className={palette === "highlight" ? "is-active" : ""} aria-label="高亮颜色" title="高亮颜色" onClick={() => { setInsertOpen(false); setEmojiOpen(false); setPalette((value) => value === "highlight" ? null : "highlight"); }}><HighlightOutlined /></button>
          {palette === "highlight" && <div className="studio-color-palette"><strong>高亮颜色</strong><div>{highlightColors.map((color) => <button type="button" key={color} aria-label={`高亮颜色 ${color}`} style={{ backgroundColor: color }} onClick={() => { editor?.chain().focus().setHighlight({ color }).run(); setPalette(null); }} />)}</div><button type="button" onClick={() => { editor?.chain().focus().unsetHighlight().run(); setPalette(null); }}>清除高亮</button></div>}
        </div>
        <span />
        {button("无序列表", Boolean(editor?.isActive("bulletList")), () => editor?.chain().focus().toggleBulletList().run(), <UnorderedListOutlined />)}
        {button("有序列表", Boolean(editor?.isActive("orderedList")), () => editor?.chain().focus().toggleOrderedList().run(), <OrderedListOutlined />)}
        {button("引用", Boolean(editor?.isActive("blockquote")), () => editor?.chain().focus().toggleBlockquote().run(), <CommentOutlined />)}
        {button("代码块", Boolean(editor?.isActive("codeBlock")), () => editor?.chain().focus().toggleCodeBlock().run(), <CodeOutlined />)}
        {button("分割线", false, () => editor?.chain().focus().setHorizontalRule().run(), <MinusOutlined />)}
        {button("链接", Boolean(editor?.isActive("link")), setLink, <LinkOutlined />)}
      </div>
      <div className={`studio-editor-layout ${insertOpen ? "has-insert-panel" : ""}`}>
        {insertOpen && <aside className="studio-insert-panel">
          <header><strong>插入</strong><button type="button" onClick={() => setInsertOpen(false)}>关闭</button></header>
          <button type="button" onClick={insertImage}><PictureOutlined /><span><b>图片</b><small>通过图片链接插入</small></span></button>
          <button type="button" onClick={() => { editor?.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run(); setInsertOpen(false); }}><TableOutlined /><span><b>表格</b><small>插入 3 × 3 表格</small></span></button>
          <button type="button" onClick={() => insertLinkedText("attachment")}><PaperClipOutlined /><span><b>附件</b><small>插入附件超链接</small></span></button>
          <button type="button" onClick={() => { editor?.chain().focus().toggleCodeBlock().run(); setInsertOpen(false); }}><CodeOutlined /><span><b>代码块</b><small>插入代码内容</small></span></button>
          <button type="button" onClick={() => { setPalette(null); setEmojiOpen((value) => !value); }}><SmileOutlined /><span><b>表情</b><small>从 Emoji 面板选择</small></span></button>
          {emojiOpen && <div className="studio-emoji-grid">{emojis.map((emoji) => <button type="button" key={emoji} onClick={() => { editor?.chain().focus().insertContent(emoji).run(); setEmojiOpen(false); setInsertOpen(false); }}>{emoji}</button>)}</div>}
          <button type="button" onClick={() => insertLinkedText("mention")}><UserAddOutlined /><span><b>提及</b><small>以超链接格式插入</small></span></button>
        </aside>}
        <main className="studio-editor-page">
          <EditorContent editor={editor} />
        </main>
        <aside className="studio-editor-outline" aria-label="文章大纲">
          <strong>大纲</strong>
          {outline.length ? outline.map((item, index) => <button type="button" key={`${item.position}-${index}`} style={{ paddingLeft: 10 + (item.level - 1) * 14 }} onClick={() => editor?.chain().focus().setTextSelection(item.position + 1).run()}>{item.text}</button>) : <p>添加标题后自动生成</p>}
        </aside>
      </div>
    </div>
  );
}
