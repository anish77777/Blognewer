// RTE = Rich Text Editor component
// Uses TinyMCE (a powerful WYSIWYG editor) so users can write styled blog content
// (bold, italic, headings, lists, images, tables, etc.) instead of plain text

import React from 'react'
import { Editor } from '@tinymce/tinymce-react'   // TinyMCE wrapper for React
import { Controller } from 'react-hook-form'
import conf from '../conf/conf'

// ─── Why Controller? ───────────────────────────────────────────────────────────
// React Hook Form's register() only works with native HTML inputs (<input>, <textarea>)
// TinyMCE is a custom/external component, so we use Controller instead.
// Controller acts as a bridge: it registers a field in RHF and passes onChange/value
// down into any custom component via the render prop.
// ───────────────────────────────────────────────────────────────────────────────

// Props:
//   name         → the field name to register in React Hook Form (e.g. "content")
//   control      → the control object from useForm() in the parent component
//   label        → optional label text shown above the editor
//   defaultValue → pre-fills the editor (used when editing an existing post)
const RTE = ({ name, control, label, defaultValue = "" }) => {

    return (
        <div className='w-full'>

            {/* Render the label only if the label prop is provided */}
            {label && (
                <label className='inline-block mb-1 pl-1 text-lg'>
                    {label}
                </label>
            )}

            {/* Controller bridges React Hook Form ↔ TinyMCE */}
            <Controller
                name={name || "content"}   // field name in RHF; defaults to "content" if not passed
                control={control}           // connects this field to the parent useForm() instance
                defaultValue={defaultValue} // initial value passed into RHF's state
                render={({ field: { onChange, value } }) => (
                    // render prop receives the field object from RHF
                    // we destructure onChange and value — this keeps RHF's internal state in sync with TinyMCE
                    <>
                        <Editor
                            apiKey={conf.tinymceApiKey || 'no-api-key'} // TinyMCE cloud API key
                            initialValue={defaultValue}  // sets the editor's starting content (HTML string)
                            value={value}

                            init={{
                                height: 500,    // editor height in pixels
                                menubar: true,  // show the top menu bar (File, Edit, Insert, etc.)

                                // ── Plugins: extend TinyMCE with extra features ──
                                plugins: [
                                    'advlist',        // advanced list styles (bullet/numbered)
                                    'autolink',       // auto-converts URLs to clickable links
                                    'lists',          // basic bullet and numbered lists
                                    'link',           // insert/edit hyperlinks
                                    'image',          // insert images
                                    'charmap',        // insert special characters (©, €, etc.)
                                    'preview',        // preview the post before publishing
                                    'anchor',         // insert anchor links (#section)
                                    'searchreplace',  // find & replace text in the editor
                                    'visualblocks',   // visually show block-level elements
                                    'insertdatetime', // insert current date/time
                                    'media',          // embed videos and media
                                    'table',          // insert and edit tables
                                    'code',           // view/edit raw HTML source
                                    'help',           // show TinyMCE help dialog
                                    'wordcount'       // live word/character count
                                ],

                                // ── Toolbar: buttons shown at the top of the editor ──
                                toolbar:
                                    'undo redo | '         +  // undo & redo actions
                                    'blocks | '            +  // paragraph / heading selector (H1, H2, etc.)
                                    'bold italic forecolor | ' +  // bold, italic, text color
                                    'alignleft aligncenter ' +    // text alignment options
                                    'alignright alignjustify | '+ // align right / justify
                                    'bullist numlist outdent indent | ' + // lists & indentation
                                    'removeformat | help',  // clear formatting | help button

                                // ── Default content styles inside the editor iframe ──
                                content_style: 'body { font-family:Helvetica,Arial,sans-serif; font-size:14px }'
                            }}

                            // When the user types/changes content in TinyMCE,
                            // this fires RHF's onChange → updates the "content" field value in the form
                            onEditorChange={onChange}
                        />
                    </>
                )}
            />

        </div>
    )
}

export default RTE
