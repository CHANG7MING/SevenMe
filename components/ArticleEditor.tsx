"use client";

import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Highlight from "@tiptap/extension-highlight";
import { TableKit } from "@tiptap/extension-table";
import {
  BoldOutlined,
  CodeOutlined,
  CommentOutlined,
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
import { useState, type ReactNode } from "react";

type OutlineItem = { level: number; text: string; position: number };

type ArticleEditorProps = {
  title: string;
  content: string;
  onTitleChange: (value: string) => void;
  onContentChange: (html: string, text: string) => void;
};

function editorOutline(editor: NonNullable<ReturnType<typeof useEditor>>) {
  const items: OutlineItem[] = [];
  editor.state.doc.descendants((node, position) => {
    if (node.type.name === "heading") items.push({ level: node.attrs.level, text: node.textContent, position });
  });
  return items.filter((item) => item.text.trim());
}

export default function ArticleEditor({ title, content, onTitleChange, onContentChange }: ArticleEditorProps) {
  const [outline, setOutline] = useState<OutlineItem[]>([]);
  const [insertOpen, setInsertOpen] = useState(false);
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [StarterKit.configure({ heading: { levels: [1, 2, 3] } }), Image, Highlight, TableKit],
    content,
    editorProps: { attributes: { class: "studio-tiptap-content" } },
    onCreate: ({ editor: current }) => setOutline(editorOutline(current)),
    onUpdate: ({ editor: current }) => {
      setOutline(editorOutline(current));
      onContentChange(current.getHTML(), current.getText());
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
          <button type="button" className={insertOpen ? "is-active" : ""} aria-label="插入内容" title="插入内容" onClick={() => setInsertOpen((value) => !value)}><PlusCircleOutlined /></button>
          {insertOpen && <div className="studio-insert-menu">
            <strong>插入</strong>
            <button type="button" onClick={insertImage}><PictureOutlined /><span><b>图片</b><small>通过图片链接插入</small></span></button>
            <button type="button" onClick={() => { editor?.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run(); setInsertOpen(false); }}><TableOutlined /><span><b>表格</b><small>插入 3 × 3 表格</small></span></button>
            <button type="button" onClick={() => insertLinkedText("attachment")}><PaperClipOutlined /><span><b>附件</b><small>插入附件超链接</small></span></button>
            <button type="button" onClick={() => { editor?.chain().focus().toggleHighlight().run(); setInsertOpen(false); }}><HighlightOutlined /><span><b>高亮</b><small>突出显示选中文字</small></span></button>
            <button type="button" onClick={() => { editor?.chain().focus().toggleCodeBlock().run(); setInsertOpen(false); }}><CodeOutlined /><span><b>代码块</b><small>插入代码内容</small></span></button>
            <button type="button" onClick={() => { editor?.chain().focus().insertContent("😀").run(); setInsertOpen(false); }}><SmileOutlined /><span><b>表情</b><small>插入表情符号</small></span></button>
            <button type="button" onClick={() => insertLinkedText("mention")}><UserAddOutlined /><span><b>提及</b><small>以超链接格式插入</small></span></button>
          </div>}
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
        <span />
        {button("无序列表", Boolean(editor?.isActive("bulletList")), () => editor?.chain().focus().toggleBulletList().run(), <UnorderedListOutlined />)}
        {button("有序列表", Boolean(editor?.isActive("orderedList")), () => editor?.chain().focus().toggleOrderedList().run(), <OrderedListOutlined />)}
        {button("引用", Boolean(editor?.isActive("blockquote")), () => editor?.chain().focus().toggleBlockquote().run(), <CommentOutlined />)}
        {button("代码块", Boolean(editor?.isActive("codeBlock")), () => editor?.chain().focus().toggleCodeBlock().run(), <CodeOutlined />)}
        {button("分割线", false, () => editor?.chain().focus().setHorizontalRule().run(), <MinusOutlined />)}
        {button("链接", Boolean(editor?.isActive("link")), setLink, <LinkOutlined />)}
      </div>
      <div className="studio-editor-layout">
        <main className="studio-editor-page">
          <input className="studio-editor-title" value={title} placeholder="请输入标题" aria-label="文章标题" onChange={(event) => onTitleChange(event.target.value)} />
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
