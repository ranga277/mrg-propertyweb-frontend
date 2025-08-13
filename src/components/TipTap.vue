<template>
  <div class="editor-container">
    <div
      v-if="editor && !readOnlyEditor"
      class="menu-bar"
      :class="{ 'disabled-div': readOnlyEditor }"
    >
      <!-- Text Formatting Group -->
      <div class="toolbar-group">
        <button
          @click.stop.prevent="editor.chain().focus().toggleBold().run()"
          :class="{ 'is-active': editor.isActive('bold') }"
          title="Bold"
        >
          <i class="icon-bold">𝐁</i>
        </button>
        <button
          @click.stop.prevent="editor.chain().focus().toggleItalic().run()"
          :class="{ 'is-active': editor.isActive('italic') }"
          title="Italic"
        >
          <i class="icon-italic">𝐼</i>
        </button>
        <button
          @click.stop.prevent="editor.chain().focus().toggleUnderline().run()"
          :class="{ 'is-active': editor.isActive('underline') }"
          title="Underline"
        >
          <i class="icon-underline">U̲</i>
        </button>
        <button
          @click.stop.prevent="editor.chain().focus().toggleStrike().run()"
          :class="{ 'is-active': editor.isActive('strike') }"
          title="Strikethrough"
        >
          <i class="icon-strike">S̶</i>
        </button>
        <button
          @click.stop.prevent="editor.chain().focus().toggleSuperscript().run()"
          :class="{ 'is-active': editor.isActive('superscript') }"
          title="Superscript"
        >
          <i class="icon-super">X²</i>
        </button>
        <button
          @click.stop.prevent="editor.chain().focus().toggleSubscript().run()"
          :class="{ 'is-active': editor.isActive('subscript') }"
          title="Subscript"
        >
          <i class="icon-sub">X₂</i>
        </button>
      </div>

      <!-- Font and Size Group -->
      <div class="toolbar-group">
        <select
          @change="
            editor.chain().focus().setFontFamily($event.target.value).run()
          "
          title="Font Family"
          class="font-select"
        >
          <option value="">Default</option>
          <option value="Arial">Arial</option>
          <option value="Helvetica">Helvetica</option>
          <option value="Times New Roman">Times New Roman</option>
          <option value="Georgia">Georgia</option>
          <option value="Verdana">Verdana</option>
          <option value="Courier New">Courier New</option>
          <option value="Comic Sans MS">Comic Sans MS</option>
          <option value="Impact">Impact</option>
        </select>

        <select
          @change="setFontSize($event.target.value)"
          title="Font Size"
          class="size-select"
        >
          <option value="">Size</option>
          <option value="10px">10px</option>
          <option value="12px">12px</option>
          <option value="14px">14px</option>
          <option value="16px">16px</option>
          <option value="18px">18px</option>
          <option value="20px">20px</option>
          <option value="24px">24px</option>
          <option value="28px">28px</option>
          <option value="32px">32px</option>
          <option value="36px">36px</option>
        </select>
      </div>

      <!-- Link and Image Group -->
      <div class="toolbar-group">
        <button
          @click.stop.prevent="toggleLink()"
          :class="{ 'is-active': editor.isActive('link') }"
          title="Add/Remove Link"
        >
          <i class="icon-link">🔗</i>
        </button>
        <button @click.stop.prevent="addImage()" title="Add Image">
          <i class="icon-image">🖼️</i>
        </button>
        <input
          ref="imageInput"
          type="file"
          accept="image/*"
          @change="handleImageUpload"
          style="display: none"
        />
      </div>

      <!-- Headings Group -->
      <div class="toolbar-group">
        <button
          @click.stop.prevent="editor.chain().focus().toggleHeading({ level: 1 }).run()"
          :class="{ 'is-active': editor.isActive('heading', { level: 1 }) }"
          title="Heading 1"
        >
          <i class="heading-btn">H1</i>
        </button>
        <button
          @click.stop.prevent="editor.chain().focus().toggleHeading({ level: 2 }).run()"
          :class="{ 'is-active': editor.isActive('heading', { level: 2 }) }"
          title="Heading 2"
        >
          <i class="heading-btn">H2</i>
        </button>
        <button
          @click.stop.prevent="editor.chain().focus().toggleHeading({ level: 3 }).run()"
          :class="{ 'is-active': editor.isActive('heading', { level: 3 }) }"
          title="Heading 3"
        >
          <i class="heading-btn">H3</i>
        </button>
      </div>

      <!-- Text Alignment Group -->
      <div class="toolbar-group">
        <button
          @click.stop.prevent="editor.chain().focus().setTextAlign('left').run()"
          :class="{ 'is-active': editor.isActive({ textAlign: 'left' }) }"
          title="Align Left"
        >
          <i class="icon-align">⊧</i>
        </button>
        <button
          @click.stop.prevent="editor.chain().focus().setTextAlign('center').run()"
          :class="{ 'is-active': editor.isActive({ textAlign: 'center' }) }"
          title="Align Center"
        >
          <i class="icon-align">⊨</i>
        </button>
        <button
          @click.stop.prevent="editor.chain().focus().setTextAlign('right').run()"
          :class="{ 'is-active': editor.isActive({ textAlign: 'right' }) }"
          title="Align Right"
        >
          <i class="icon-align">⊩</i>
        </button>
        <button
          @click.stop.prevent="editor.chain().focus().setTextAlign('justify').run()"
          :class="{ 'is-active': editor.isActive({ textAlign: 'justify' }) }"
          title="Justify"
        >
          <i class="icon-align">⊞</i>
        </button>
      </div>

      <!-- Lists Group -->
      <div class="toolbar-group">
        <button
          @click.stop.prevent="editor.chain().focus().toggleBulletList().run()"
          :class="{ 'is-active': editor.isActive('bulletList') }"
          title="Bullet List"
        >
          <i class="icon-list">☰</i>
        </button>
        <button
          @click.stop.prevent="editor.chain().focus().toggleOrderedList().run()"
          :class="{ 'is-active': editor.isActive('orderedList') }"
          title="Numbered List"
        >
          <i class="icon-list">☱</i>
        </button>
        <button
          @click.stop.prevent="toggleLetterList()"
          :class="{ 'is-active': isLetterListActive() }"
          title="Letter List (A, B, C)"
        >
          <i class="icon-list">Ⓐ</i>
        </button>
        <button
          @click.stop.prevent="editor.chain().focus().toggleTaskList().run()"
          :class="{ 'is-active': editor.isActive('taskList') }"
          title="Task List"
        >
          <i class="icon-task">☑</i>
        </button>
      </div>

      <!-- Indentation Group -->
      <div class="toolbar-group">
        <button @click.stop.prevent="indentText()" title="Increase Indent (Tab)">
          <i class="icon-indent">⇥</i>
        </button>
        <button @click.stop.prevent="outdentText()" title="Decrease Indent (Shift+Tab)">
          <i class="icon-indent">⇤</i>
        </button>
      </div>

      <!-- Color Group -->
      <div class="toolbar-group">
        <div class="color-picker-wrapper">
          <input
            type="color"
            @input="editor.chain().focus().setColor($event.target.value).run()"
            :value="getCurrentColor()"
            title="Text Color"
            class="color-picker"
          />
        </div>
        <div class="color-swatches">
          <button
            v-for="color in fixedColors"
            :key="color.value"
            :style="{ backgroundColor: color.value }"
            class="color-swatch"
            @click.stop.prevent="setColor(color.value)"
            :title="color.name"
          ></button>
        </div>
      </div>
      <!-- Other Actions Group -->
      <div class="toolbar-group">
        <button
          @click.stop.prevent="editor.chain().focus().setHorizontalRule().run()"
          title="Horizontal Rule"
        >
          <i class="icon-hr">―</i>
        </button>
        <button
          @click.stop.prevent="editor.chain().focus().clearNodes().unsetAllMarks().run()"
          title="Clear Formatting"
        >
          <i class="icon-clear">🧹</i>
        </button>
      </div>

      <!-- Undo/Redo Group -->
      <div class="toolbar-group">
        <button
          @click.stop.prevent="editor.chain().focus().undo().run()"
          :disabled="!editor.can().undo()"
          title="Undo"
        >
          <i class="icon-undo">↶</i>
        </button>
        <button
          @click.stop.prevent="editor.chain().focus().redo().run()"
          :disabled="!editor.can().redo()"
          title="Redo"
        >
          <i class="icon-redo">↷</i>
        </button>
      </div>

      <!-- Table Group -->
      <div class="toolbar-group">
        <!-- <button 
          @click.stop.prevent="showTableMenu = !showTableMenu"
          title="Table Options"
          class="dropdown-toggle"
        >
          <i class="icon-table">⚏</i>
          <span class="dropdown-arrow">▼</span>
        </button> -->

        <div style="display: flex; flex-wrap: wrap; gap: 2px">
          <button
            @click.stop.prevent="
              insertTable();
              showTableMenu = false;
            "
          >
            <i class="menu-icon">➕</i> Insert Table
          </button>
          <button
            @click.stop.prevent="
              editor.chain().focus().addColumnBefore().run();
              showTableMenu = false;
            "
            :disabled="!editor.can().addColumnBefore()"
          >
            <i class="menu-icon">⫷</i> Add Column Before
          </button>
          <button
            @click.stop.prevent="
              editor.chain().focus().addColumnAfter().run();
              showTableMenu = false;
            "
            :disabled="!editor.can().addColumnAfter()"
          >
            <i class="menu-icon">⫸</i> Add Column After
          </button>
          <button
            @click.stop.prevent="
              editor.chain().focus().deleteColumn().run();
              showTableMenu = false;
            "
            :disabled="!editor.can().deleteColumn()"
          >
            <i class="menu-icon">🗑</i> Delete Column
          </button>
          <button
            @click.stop.prevent="
              editor.chain().focus().addRowBefore().run();
              showTableMenu = false;
            "
            :disabled="!editor.can().addRowBefore()"
          >
            <i class="menu-icon">⬆</i> Add Row Before
          </button>
          <button
            @click.stop.prevent="
              editor.chain().focus().addRowAfter().run();
              showTableMenu = false;
            "
            :disabled="!editor.can().addRowAfter()"
          >
            <i class="menu-icon">⬇</i> Add Row After
          </button>
          <button
            @click.stop.prevent="
              editor.chain().focus().deleteRow().run();
              showTableMenu = false;
            "
            :disabled="!editor.can().deleteRow()"
          >
            <i class="menu-icon">🗑</i> Delete Row
          </button>
          <button
            @click.stop.prevent="editor.chain().focus().mergeCells().run()"
            :disabled="!editor.can().mergeCells()"
          >
            <i class="menu-icon">🧩</i> Merge Cells
          </button>
          <button
            @click.stop.prevent="editor.chain().focus().splitCell().run()"
            :disabled="!editor.can().splitCell()"
          >
            <i class="menu-icon">🔀</i> Split Cell
          </button>
          <!-- <button
            :disabled="!editor.can().deleteSelection()"
            @click.stop.prevent="editor.chain().focus().deleteSelection().run()"
          >
            <i class="menu-icon">🧹</i> Clear Cell
          </button> -->
          <button
            @click.stop.prevent="
              editor.chain().focus().deleteTable().run();
              showTableMenu = false;
            "
            :disabled="!editor.can().deleteTable()"
          >
            <i class="menu-icon">❌</i> Delete Table
          </button>
        </div>
      </div>
    </div>

    <editor-content :editor="editor" class="editor-content" />

    <!-- <div class="html-output">
      <div class="output-header">
        <h3>🔧 HTML Output</h3>
        <button @click.stop.prevent="copyToClipboard" class="copy-btn">
          <i class="copy-icon">📋</i> Copy HTML
        </button>
      </div>
      <pre>{{ htmlOutput }}</pre>
    </div> -->
  </div>
</template>

<script>
import { Editor, EditorContent } from "@tiptap/vue-3";
import StarterKit from "@tiptap/starter-kit";
import Table from "@tiptap/extension-table";
import TableRow from "@tiptap/extension-table-row";
import TableHeader from "@tiptap/extension-table-header";
import TableCell from "@tiptap/extension-table-cell";
import TextStyle from "@tiptap/extension-text-style";
import Color from "@tiptap/extension-color";
import Image from "@tiptap/extension-image";
import TextAlign from "@tiptap/extension-text-align";
import TaskList from "@tiptap/extension-task-list";
import TaskItem from "@tiptap/extension-task-item";
import Underline from "@tiptap/extension-underline";
import Link from "@tiptap/extension-link";
import Superscript from "@tiptap/extension-superscript";
import Subscript from "@tiptap/extension-subscript";
import FontFamily from "@tiptap/extension-font-family";
import { Extension } from "@tiptap/core";
import ListItem from "@tiptap/extension-list-item";
import BulletList from "@tiptap/extension-bullet-list";
import OrderedList from "@tiptap/extension-ordered-list";

// Font Size Extension
const FontSize = Extension.create({
  name: "fontSize",

  addOptions() {
    return {
      types: ["textStyle"],
    };
  },

  addGlobalAttributes() {
    return [
      {
        types: this.options.types,
        attributes: {
          fontSize: {
            default: null,
            parseHTML: (element) => element.style.fontSize || null,
            renderHTML: (attributes) => {
              if (!attributes.fontSize) {
                return {};
              }
              return {
                style: `font-size: ${attributes.fontSize}`,
              };
            },
          },
        },
      },
    ];
  },

  addCommands() {
    return {
      setFontSize:
        (fontSize) =>
        ({ chain }) => {
          return chain().setMark("textStyle", { fontSize }).run();
        },
      unsetFontSize:
        () =>
        ({ chain }) => {
          return chain()
            .setMark("textStyle", { fontSize: null })
            .removeEmptyTextStyle()
            .run();
        },
    };
  },
});

// Enhanced List Item Extension with smart indentation
const EnhancedListItem = ListItem.extend({
  addKeyboardShortcuts() {
    return {
      ...(this.parent?.() || {}),
      Tab: () => {
        const { state } = this.editor;
        const { selection } = state;
        const { $from } = selection;

        // Check if we're in a list item
        const listItem = $from.node(-1);
        const list = $from.node(-2);

        if (listItem && listItem.type.name === "listItem" && list) {
          // Get current depth
          let depth = 0;
          let node = $from;
          while (node.depth > 0) {
            if (node.node().type.name === "listItem") {
              depth++;
            }
            node = node.node(-1) ? state.doc.resolve(node.before()) : null;
            if (!node) break;
          }

          // Apply different list styles based on depth and list type
          if (list.type.name === "orderedList") {
            const listStyles = [
              "decimal",
              "lower-roman",
              "lower-alpha",
              "decimal",
            ];
            const style = listStyles[depth % listStyles.length];

            return this.editor
              .chain()
              .sinkListItem("listItem")
              .updateAttributes("orderedList", { style })
              .run();
          } else if (list.type.name === "bulletList") {
            const listStyles = ["disc", "circle", "square", "disc"];
            const style = listStyles[depth % listStyles.length];

            return this.editor
              .chain()
              .sinkListItem("listItem")
              .updateAttributes("bulletList", { style })
              .run();
          }
        }

        return false;
      },
      "Shift-Tab": () => {
        return this.editor.commands.liftListItem("listItem");
      },
    };
  },
});

// Enhanced Ordered List Extension
const EnhancedOrderedList = OrderedList.extend({
  addAttributes() {
    return {
      ...(this.parent?.() || {}),
      style: {
        default: "decimal",
        parseHTML: (element) => element.style.listStyleType || "decimal",
        renderHTML: (attributes) => {
          return {
            style: `list-style-type: ${attributes.style}`,
          };
        },
      },
    };
  },
});

// Enhanced Bullet List Extension
const EnhancedBulletList = BulletList.extend({
  addAttributes() {
    return {
      ...(this.parent?.() || {}),
      style: {
        default: "disc",
        parseHTML: (element) => element.style.listStyleType || "disc",
        renderHTML: (attributes) => {
          return {
            style: `list-style-type: ${attributes.style}`,
          };
        },
      },
    };
  },
});

// Custom Indent Extension for non-list content
const IndentExtension = Extension.create({
  name: "indent",

  addOptions() {
    return {
      types: ["paragraph", "heading"],
      minLevel: 0,
      maxLevel: 8,
    };
  },

  addGlobalAttributes() {
    return [
      {
        types: this.options.types,
        attributes: {
          indent: {
            default: 0,
            parseHTML: (element) => {
              const dataIndent = element.getAttribute("data-indent");
              if (dataIndent) {
                return parseInt(dataIndent, 10);
              }

              const style = element.getAttribute("style");
              if (style) {
                const marginMatch = style.match(
                  /margin-left:\s*(\d+(?:\.\d+)?)(?:rem|px|em)/
                );
                if (marginMatch) {
                  const marginValue = parseFloat(marginMatch[1]);
                  if (style.includes("rem")) {
                    return Math.round(marginValue / 1.5);
                  } else if (style.includes("px")) {
                    return Math.round(marginValue / 24);
                  } else if (style.includes("em")) {
                    return Math.round(marginValue / 1.5);
                  }
                }
              }
              return 0;
            },
            renderHTML: (attributes) => {
              if (!attributes.indent || attributes.indent === 0) {
                return {};
              }

              const marginLeft = `${attributes.indent * 1.5}rem`;
              return {
                style: `margin-left: ${marginLeft}`,
                "data-indent": attributes.indent,
              };
            },
          },
        },
      },
    ];
  },

  addCommands() {
    return {
      indent:
        () =>
        ({ tr, state, dispatch }) => {
          const { selection } = state;
          const { from, to } = selection;

          let shouldUpdate = false;

          state.doc.nodesBetween(from, to, (node) => {
            if (this.options.types.includes(node.type.name)) {
              const currentIndent = node.attrs.indent || 0;
              if (currentIndent < this.options.maxLevel) {
                shouldUpdate = true;
              }
            }
          });

          if (!shouldUpdate) {
            return false;
          }

          if (dispatch) {
            state.doc.nodesBetween(from, to, (node, pos) => {
              if (this.options.types.includes(node.type.name)) {
                const currentIndent = node.attrs.indent || 0;
                if (currentIndent < this.options.maxLevel) {
                  tr.setNodeMarkup(pos, undefined, {
                    ...node.attrs,
                    indent: currentIndent + 1,
                  });
                }
              }
            });
          }

          return true;
        },

      outdent:
        () =>
        ({ tr, state, dispatch }) => {
          const { selection } = state;
          const { from, to } = selection;

          let shouldUpdate = false;

          state.doc.nodesBetween(from, to, (node) => {
            if (this.options.types.includes(node.type.name)) {
              const currentIndent = node.attrs.indent || 0;
              if (currentIndent > this.options.minLevel) {
                shouldUpdate = true;
              }
            }
          });

          if (!shouldUpdate) {
            return false;
          }

          if (dispatch) {
            state.doc.nodesBetween(from, to, (node, pos) => {
              if (this.options.types.includes(node.type.name)) {
                const currentIndent = node.attrs.indent || 0;
                if (currentIndent > this.options.minLevel) {
                  tr.setNodeMarkup(pos, undefined, {
                    ...node.attrs,
                    indent: currentIndent - 1,
                  });
                }
              }
            });
          }

          return true;
        },
    };
  },

  addKeyboardShortcuts() {
    return {
      Tab: () => {
        // Only handle Tab for non-list items
        if (!this.editor.isActive("listItem")) {
          return this.editor.commands.indent();
        }
        return false;
      },
      "Shift-Tab": () => {
        // Only handle Shift-Tab for non-list items
        if (!this.editor.isActive("listItem")) {
          return this.editor.commands.outdent();
        }
        return false;
      },
    };
  },
});

export default {
  components: {
    EditorContent,
  },

  props: {
    modelValue: {
      type: String,
      //   default: '',
    },
    readOnlyEditor: {
      type: Boolean,
    },
  },
  emits: ["update:modelValue", "update:html", "update:text"],

  data() {
    return {
      editor: null,
      htmlOutput: "",
      showTableMenu: false,
      fixedColors: [
        { name: "Black", value: "#000000" },
        { name: "Red", value: "#FF0000" },
        { name: "Green", value: "#008000" },
        { name: "Blue", value: "#0000FF" },
        { name: "Orange", value: "#FFA500" },
        { name: "Purple", value: "#800080" },
        { name: "Gray", value: "#808080" },
        { name: "Brand Blue", value: "rgb(11, 83, 148)" },
      ],
    };
  },

  watch: {
    modelValue(newVal) {
      if (this.editor && newVal && newVal !== this.editor.getHTML()) {
        this.editor.commands.setContent(newVal, false);
      }
    },
    readOnlyEditor(newVal) {
      if (this.editor) {
        this.editor.setEditable(!newVal);
      }
    },
  },

  mounted() {
    this.editor = new Editor({
      //   content: `
      //     <h2>🎉 Enhanced TipTap Editor with Smart List Indentation</h2>
      //     <p>This editor now includes smart list indentation with Tab key support:</p>
      //     <ol>
      //       <li>First level (decimal: 1, 2, 3...)
      //         <ol style="list-style-type: lower-roman;">
      //           <li>Second level (roman: i, ii, iii...)
      //             <ol style="list-style-type: lower-alpha;">
      //               <li>Third level (letters: a, b, c...)</li>
      //               <li>Another third level item</li>
      //             </ol>
      //           </li>
      //           <li>Another second level item</li>
      //         </ol>
      //       </li>
      //       <li>Back to first level</li>
      //     </ol>

      //     <p><strong>How to use:</strong></p>
      //     <ul>
      //       <li>Press <strong>Tab</strong> in a list to indent and change style</li>
      //       <li>Press <strong>Shift+Tab</strong> to outdent</li>
      //       <li>Works with both ordered and unordered lists</li>
      //       <li>Automatic style changes: 1→i→a→1 for ordered, •→○→■→• for bullets</li>
      //     </ul>

      //     <p>Try it out! Create a list and press Tab to see the magic happen! ✨</p>
      //   `,
      content: this.modelValue || "",
      editable: !this.readOnlyEditor,
      extensions: [
        StarterKit.configure({
          listItem: false,
          bulletList: false,
          orderedList: false,
        }),
        EnhancedListItem,
        EnhancedBulletList,
        EnhancedOrderedList,
        Underline,
        TextStyle,
        Color,
        FontSize,
        FontFamily.configure({
          types: ["textStyle"],
        }),
        Image.configure({
          inline: true,
          allowBase64: true,
        }),
        Link.configure({
          openOnClick: false,
          autolink: true,
          defaultProtocol: "https",
        }),
        Superscript,
        Subscript,
        IndentExtension.configure({
          types: ["paragraph", "heading"],
          minLevel: 0,
          maxLevel: 8,
        }),
        TextAlign.configure({
          types: ["heading", "paragraph"],
        }),
        Table.configure({
          resizable: true,
        }),
        TableRow,
        TableHeader,
        TableCell,
        TaskList,
        TaskItem.configure({
          nested: true,
        }),
      ],
      onUpdate: () => {
        const html = this.editor.getHTML();
        const text = this.editor.getText();

        this.htmlOutput = html;

        this.$emit("update:modelValue", html);
        this.$emit("update:html", html);
        this.$emit("update:text", text);
      },
    });

    this.htmlOutput = this.editor.getHTML();
    this.$emit("update:modelValue", this.htmlOutput);
    this.$emit("update:html", this.htmlOutput);
    this.$emit("update:text", this.editor.getText());

    // Close dropdown when clicking outside
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".table-group")) {
        this.showTableMenu = false;
      }
    });
  },

  beforeUnmount() {
    this.editor?.destroy();
  },

  methods: {
    copyToClipboard() {
      navigator.clipboard
        .writeText(this.htmlOutput)
        .then(() => {
          const btn = document.querySelector(".copy-btn");
          const originalText = btn.innerHTML;
          btn.innerHTML = '<i class="copy-icon">✅</i> Copied!';
          btn.style.background = "#10b981";

          setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.background = "";
          }, 2000);
        })
        .catch((err) => {
          console.error("Failed to copy: ", err);
          alert("Failed to copy HTML. Please try again.");
        });
    },

    insertTable() {
      this.editor
        .chain()
        .focus()
        .insertTable({ rows: 3, cols: 3, withHeaderRow: true })
        .run();
    },

    indentText() {
      if (this.editor.isActive("listItem")) {
        // For list items, use the enhanced Tab functionality
        const { state } = this.editor;
        const { selection } = state;
        const { $from } = selection;

        const listItem = $from.node(-1);
        const list = $from.node(-2);

        if (listItem && listItem.type.name === "listItem" && list) {
          // Get current depth
          let depth = 0;
          let node = $from;
          while (node.depth > 0) {
            if (node.node().type.name === "listItem") {
              depth++;
            }
            node = node.node(-1) ? state.doc.resolve(node.before()) : null;
            if (!node) break;
          }

          // Apply different list styles based on depth and list type
          if (list.type.name === "orderedList") {
            const listStyles = [
              "decimal",
              "lower-roman",
              "lower-alpha",
              "decimal",
            ];
            const style = listStyles[depth % listStyles.length];

            this.editor
              .chain()
              .sinkListItem("listItem")
              .updateAttributes("orderedList", { style })
              .run();
          } else if (list.type.name === "bulletList") {
            const listStyles = ["disc", "circle", "square", "disc"];
            const style = listStyles[depth % listStyles.length];

            this.editor
              .chain()
              .sinkListItem("listItem")
              .updateAttributes("bulletList", { style })
              .run();
          }
        }
      } else {
        this.editor.chain().focus().indent().run();
      }
    },

    outdentText() {
      if (this.editor.isActive("listItem")) {
        this.editor.chain().focus().liftListItem("listItem").run();
      } else {
        this.editor.chain().focus().outdent().run();
      }
    },

    getCurrentColor() {
      return this.editor.getAttributes("textStyle").color || "#000000";
    },

    setFontSize(size) {
      if (size) {
        this.editor.chain().focus().setFontSize(size).run();
      } else {
        this.editor.chain().focus().unsetFontSize().run();
      }
    },

    toggleLink() {
      const previousUrl = this.editor.getAttributes("link").href;
      const url = window.prompt("Enter URL:", previousUrl);

      if (url === null) {
        return;
      }

      if (url === "") {
        this.editor.chain().focus().extendMarkRange("link").unsetLink().run();
        return;
      }

      this.editor
        .chain()
        .focus()
        .extendMarkRange("link")
        .setLink({ href: url })
        .run();
    },

    addImage() {
      this.$refs.imageInput.click();
    },

    handleImageUpload(event) {
      const file = event.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
          this.editor.chain().focus().setImage({ src: e.target.result }).run();
        };
        reader.readAsDataURL(file);
      }
    },

    toggleLetterList() {
      // Check if we're in an ordered list and toggle list-style-type
      if (this.editor.isActive("orderedList")) {
        // If already in letter list, convert to normal numbered list
        if (this.isLetterListActive()) {
          this.editor
            .chain()
            .focus()
            .updateAttributes("orderedList", { style: "decimal" })
            .run();
        } else {
          // Convert to letter list
          this.editor
            .chain()
            .focus()
            .updateAttributes("orderedList", { style: "lower-alpha" })
            .run();
        }
      } else {
        // Create new letter list
        this.editor
          .chain()
          .focus()
          .toggleOrderedList()
          .updateAttributes("orderedList", { style: "lower-alpha" })
          .run();
      }
    },

    isLetterListActive() {
      const attrs = this.editor.getAttributes("orderedList");
      return (
        this.editor.isActive("orderedList") && attrs.style === "lower-alpha"
      );
    },
    setColor(color) {
      if (this.editor) {
        this.editor.chain().focus().setColor(color).run();
      }
    },
  },
};
</script>

<style scoped>
.disabled-div,
.disabled-div * {
  pointer-events: none !important;
  opacity: 0.5 !important;
  cursor: not-allowed !important;
}
.editor-container {
  margin: 0 auto;
  /* font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; */
}

.menu-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 5px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 12px 12px 0 0;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.toolbar-group {
  display: flex;
  gap: 2px;
  padding: 1px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  backdrop-filter: blur(10px);
  position: relative;
}

.toolbar-group button {
  padding: 2px;
  border: none;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s ease;
  font-size: 14px;
  min-width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.toolbar-group button:hover {
  background: rgba(255, 255, 255, 1);
  transform: translateY(-1px);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
}

.toolbar-group button.is-active {
  background: #4f46e5;
  color: white;
  box-shadow: 0 2px 8px rgba(79, 70, 229, 0.3);
}

.toolbar-group button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none;
}

.toolbar-group button:disabled:hover {
  transform: none;
  box-shadow: none;
}

/* Select Styles */
.font-select,
.size-select {
  padding: 2px;
  border: none;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 6px;
  cursor: pointer;
  font-size: 12px;
  min-width: 80px;
  height: 24px;
}

.font-select:hover,
.size-select:hover {
  background: rgba(255, 255, 255, 1);
}

/* Icon Styles */
.icon-bold,
.icon-italic,
.icon-underline,
.icon-strike,
.icon-super,
.icon-sub,
.icon-link,
.icon-image,
.icon-align,
.icon-list,
.icon-task,
.icon-indent,
.icon-hr,
.icon-clear,
.icon-undo,
.icon-redo,
.icon-table {
  font-size: 16px;
  font-weight: bold;
}

.heading-btn {
  font-weight: bold;
  font-size: 12px;
}

.color-picker-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.color-picker {
  width: 24px;
  height: 24px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  background: none;
}

.color-icon {
  position: absolute;
  pointer-events: none;
  font-size: 22px;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
}

.color-swatches {
  display: flex;
  gap: 4px;
  align-items: center;
}

.color-swatch {
  width: 24px;
  height: 24px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: transform 0.2s ease;
}

.color-swatch:hover {
  transform: scale(1.1);
  box-shadow: 0 0 4px rgba(0, 0, 0, 0.3);
}

/* Table Dropdown - FIXED Z-INDEX */
.table-group {
  position: relative;
}

.dropdown-toggle {
  position: relative;
}

.dropdown-arrow {
  font-size: 10px;
  margin-left: 4px;
}

.dropdown-menu {
  position: absolute;
  top: 100%;
  left: 0;
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
  z-index: 999999; /* FIXED: Increased z-index */
  min-width: 180px;
  padding: 8px;
  margin-top: 4px;
}

.dropdown-menu button {
  width: 100%;
  justify-content: flex-start;
  padding: 8px 12px;
  margin-bottom: 2px;
  background: transparent;
  color: #374151;
  font-size: 13px;
}

.dropdown-menu button:hover {
  background: #f3f4f6;
  color: #111827;
}

.menu-icon {
  margin-right: 8px;
  font-size: 12px;
}

.editor-content {
  display: flex;
  border: 1px solid #e5e7eb;
  border-top: none;
  padding: 5px;
  min-height: 370px;
  background: white;
  border-radius: 0 0 12px 12px;
  line-height: 1.6;
  position: relative; /* FIXED: Added for proper z-index stacking */
  z-index: 0 !important;
  max-height: 370px;
  overflow-y: auto;
}

/* Editor Content Styling */
.editor-content :deep(.ProseMirror) {
  flex: 1;
  outline: none;
  font-size: 16px;
  line-height: 1.6;
  position: relative; /* FIXED: Added for proper z-index stacking */
  z-index: 0 !important;
}

.editor-content :deep(.ProseMirror .selectedCell) {
  background-color: #c7d2fe !important; /* Light indigo */
  outline: 2px solid #4f46e5; /* Indigo border */
}

.editor-content :deep(.ProseMirror h1) {
  font-size: 2em;
  font-weight: bold;
  margin: 0.5em 0;
  color: #1f2937;
}

.editor-content :deep(.ProseMirror h2) {
  font-size: 1.5em;
  font-weight: bold;
  margin: 0.5em 0;
  color: #374151;
}

.editor-content :deep(.ProseMirror h3) {
  font-size: 1.2em;
  font-weight: bold;
  margin: 0.5em 0;
  color: #4b5563;
}

.editor-content :deep(.ProseMirror ul) {
  padding-left: 1.5em;
  margin: 1em 0;
}

.editor-content :deep(.ProseMirror ol) {
  padding-left: 1.5em;
  margin: 1em 0;
}

.editor-content :deep(.ProseMirror li) {
  margin: 0.25em 0;
}

/* Table Styling */
.editor-content :deep(.ProseMirror table) {
  border-collapse: collapse;
  margin: 16px 0;
  width: 100%;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.editor-content :deep(.ProseMirror td),
.editor-content :deep(.ProseMirror th) {
  border: 1px solid #e5e7eb;
  padding: 12px;
  min-width: 100px;
  vertical-align: top;
}

.editor-content :deep(.ProseMirror th) {
  background-color: #f9fafb;
  font-weight: 600;
  color: #374151;
}

.editor-content :deep(.ProseMirror tr:nth-child(even)) {
  background-color: #f9fafb;
}

/* Task List Styling */
.editor-content :deep(.ProseMirror ul[data-type="taskList"]) {
  list-style: none;
  padding-left: 0;
}

.editor-content :deep(.ProseMirror li[data-type="taskItem"]) {
  display: flex;
  align-items: flex-start;
}

.editor-content :deep(.ProseMirror li[data-type="taskItem"] > label) {
  margin-right: 8px;
  user-select: none;
}

.html-output {
  margin-top: 20px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  overflow: hidden;
}

.output-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  background: #334155;
  color: white;
}

.output-header h3 {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
}

.copy-btn {
  padding: 8px 16px;
  background: #0ea5e9;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  gap: 6px;
}

.copy-btn:hover {
  background: #0284c7;
  transform: translateY(-1px);
}

.html-output pre {
  white-space: pre-wrap;
  word-wrap: break-word;
  background: white;
  padding: 20px;
  margin: 0;
  font-family: "Monaco", "Menlo", "Ubuntu Mono", monospace;
  font-size: 13px;
  line-height: 1.5;
  color: #334155;
  max-height: 300px;
  overflow-y: auto;
}

.copy-icon {
  font-size: 14px;
}

/* Indent Styling - Enhanced for direct HTML styles */
.editor-content :deep(.ProseMirror [data-indent="1"]),
.editor-content :deep(.ProseMirror [style*="margin-left: 3rem"]) {
  margin-left: 3rem !important;
}

.editor-content :deep(.ProseMirror [data-indent="2"]),
.editor-content :deep(.ProseMirror [style*="margin-left: 5rem"]) {
  margin-left: 5rem !important;
}

.editor-content :deep(.ProseMirror [data-indent="3"]),
.editor-content :deep(.ProseMirror [style*="margin-left: 4.5rem"]) {
  margin-left: 4.5rem !important;
}

.editor-content :deep(.ProseMirror [data-indent="4"]),
.editor-content :deep(.ProseMirror [style*="margin-left: 6rem"]) {
  margin-left: 6rem !important;
}

.editor-content :deep(.ProseMirror [data-indent="5"]),
.editor-content :deep(.ProseMirror [style*="margin-left: 7.5rem"]) {
  margin-left: 7.5rem !important;
}

.editor-content :deep(.ProseMirror [data-indent="6"]),
.editor-content :deep(.ProseMirror [style*="margin-left: 9rem"]) {
  margin-left: 9rem !important;
}

.editor-content :deep(.ProseMirror [data-indent="7"]),
.editor-content :deep(.ProseMirror [style*="margin-left: 10.5rem"]) {
  margin-left: 10.5rem !important;
}

.editor-content :deep(.ProseMirror [data-indent="8"]),
.editor-content :deep(.ProseMirror [style*="margin-left: 12rem"]) {
  margin-left: 12rem !important;
}

/* General indented content styling */
.editor-content :deep(.ProseMirror p[style*="margin-left"]),
.editor-content :deep(.ProseMirror h1[style*="margin-left"]),
.editor-content :deep(.ProseMirror h2[style*="margin-left"]),
.editor-content :deep(.ProseMirror h3[style*="margin-left"]),
.editor-content :deep(.ProseMirror h4[style*="margin-left"]),
.editor-content :deep(.ProseMirror h5[style*="margin-left"]),
.editor-content :deep(.ProseMirror h6[style*="margin-left"]) {
  transition: margin-left 0.2s ease;
}
@media (max-width: 768px) {
  .editor-container {
    padding: 10px;
  }

  .menu-bar {
    padding: 8px;
    gap: 4px;
  }

  .toolbar-group {
    padding: 2px;
  }

  .toolbar-group button {
    padding: 6px 8px;
    min-width: 32px;
    height: 32px;
    font-size: 12px;
  }

  .output-header {
    flex-direction: column;
    gap: 12px;
    align-items: flex-start;
  }
}
</style>