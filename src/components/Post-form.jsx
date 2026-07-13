// PostForm — used for BOTH creating and editing a blog post
// If a "post" prop is passed  → EDIT MODE  (pre-fills the form with existing data)
// If no "post" prop is passed → CREATE MODE (empty form for a new post)

import { useForm } from "react-hook-form";
import { useEffect, useCallback } from "react";

import appwriteService from "../appwrite/config"
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { Input, Button, RTE, Select, Container } from "./index";

// ─── Component ───────────────────────────────────────────────────────────────
// Props:
//   post → existing post object (passed when editing). Undefined when creating.
const PostForm = ({ post }) => {

    // ── useForm setup ────────────────────────────────────────────────────────
    // register     → connects <input> fields to RHF (tracks value, validation)
    // handleSubmit → wraps our submit fn; validates all fields before calling it
    // watch        → subscribes to field value changes in real time
    // setValue     → programmatically set a field's value (used for slug auto-fill)
    // control      → passed to Controller-based components like RTE
    // getValues    → read the current value of any field (used to pre-fill RTE)
    const { register, handleSubmit, watch, setValue, control, getValues } = useForm({
        defaultValues: {
            // Pre-fill fields with existing post data when editing, otherwise empty
            title:   post ? post.title   : "",
            slug:    post ? post.slug    : "",
            content: post ? post.content : "",
            status:  post ? post.status  : "active"
        }
    })

    const navigate = useNavigate();

    // Get the currently logged-in user's data from Redux store
    // Used to attach userId when creating a new post
    const userData = useSelector((state) => state.auth.userData);


    // ── submit function ──────────────────────────────────────────────────────
    // Called automatically by handleSubmit() after all validations pass
    // "data" contains all form field values: { title, slug, content, image, status }
    const submit = async (data) => {
        const imageFile = data.image?.[0];

        if (post) {
            // ── EDIT MODE: a post prop was passed, so we are updating an existing post ──

            if (imageFile) {
                // User selected a NEW image → upload it first
                const file = await appwriteService.uploadFile(imageFile);

                // Delete the OLD featured image from Appwrite storage
                // (only if new upload succeeded, to avoid losing the old image on failure)
                if (file) {
                    await appwriteService.deleteFile(post.featuredImage);
                }

                // Update the post document in the database with the new image id
                const dbPost = await appwriteService.updatePost(post.$id, {
                    ...data,
                    featuredImage: file.$id ? file.$id : undefined, // use new image id if upload succeeded
                });

                if (dbPost) {
                    // Redirect to the updated post's page
                    navigate(`/post/${dbPost.$id}`);
                }

            } else {
                // User did NOT select a new image → keep the existing featured image

                const dbPost = await appwriteService.updatePost(post.$id, {
                    ...data,
                    featuredImage: post.featuredImage, // retain the old image id
                });

                if (dbPost) {
                    // Redirect to the updated post's page
                    navigate(`/post/${dbPost.$id}`);
                }
            }

        } else {
            // ── CREATE MODE: no post prop, so we are creating a brand-new post ──

            // Upload the featured image first (if user selected one)
            const file = imageFile
                ? await appwriteService.uploadFile(imageFile)
                : null;

            // Create the post document in the Appwrite database
            const dbPost = await appwriteService.createPost({
                ...data,
                featuredImage: file ? file.$id : undefined, // attach the image id if upload succeeded
                userId: userData?.$id,                       // associate post with the logged-in user
            });

            if (!dbPost && file) {
                await appwriteService.deleteFile(file.$id);
            }

            if (dbPost) {
                // Redirect to the newly created post's page
                navigate(`/post/${dbPost.$id}`);
            }
        }
    };

    // ── slugTransform ────────────────────────────────────────────────────────
    // Converts a human-readable title into a URL-safe slug
    // Example: "Hello World!" → "hello-world-"
    // useCallback ensures this function is NOT re-created on every render
    // (stable reference needed so the useEffect below doesn't re-run unnecessarily)
    const slugTransform = useCallback((value) => {
        if (value && typeof value === "string")
            return value
                .toLowerCase()                        // "Hello World" → "hello world"
                .trim()                               // remove leading/trailing spaces
                .replace(/\s+/g, "-")                 // spaces → dashes: "hello world" → "hello-world"
                .replace(/[^a-zA-Z0-9-]/g, "-")       // special chars → dashes: "hello@world!" → "hello-world-"
        return value || "";
    }, []) // empty dependency array → function is created only once

    // ── Auto-update slug whenever title changes ──────────────────────────────
    // watch() subscribes to all form field changes
    // whenever "title" changes, we transform it and set it as the slug value
    // shouldValidate:true → re-runs slug validation immediately after setting
    // Cleanup: unsubscribe when the component unmounts to prevent memory leaks
    useEffect(() => {
        const subscription = watch((value) => {
            if (value.title) {
                setValue("slug",
                    slugTransform(value.title), { shouldValidate: true }
                )
            }
        })
        return () => subscription.unsubscribe(); // cleanup on component unmount
    }, [watch, slugTransform, setValue])

    // ── JSX ──────────────────────────────────────────────────────────────────
    return (
        // handleSubmit(submit) → validates all fields first, then calls submit(data)
        <form onSubmit={handleSubmit(submit)} className="flex flex-wrap">

            {/* ── LEFT COLUMN (2/3 width): main content fields ── */}
            <div className="w-2/3 px-2">

                {/* Title input — required field */}
                <Input
                    label="Title : "
                    placeholder="Title"
                    className="mb-4"
                    {...register("title", {
                        required: true,  // form won't submit if title is empty
                    })}
                />

                {/* Slug input — auto-filled from title, but user can manually edit too */}
                <Input
                    label="Slug : "
                    placeholder="Slug"
                    className="mb-4"
                    {...register("slug", {
                        required: true,  // form won't submit if slug is empty
                    })}
                    onChange={(e) => {
                        // When user manually edits the slug, transform it to URL-safe format
                        setValue("slug", slugTransform(e.target.value), { shouldValidate: true })
                    }}
                />

                {/* RTE (Rich Text Editor) for the main post content */}
                {/* control is required because RTE uses Controller internally */}
                {/* defaultValue pre-fills the editor when editing an existing post */}
                <RTE
                    label="Content : "
                    name="content"
                    control={control}
                    defaultValue={getValues("content")}  // reads current "content" field value from RHF
                />
            </div>

            {/* ── RIGHT COLUMN (1/3 width): image, status, submit ── */}
            <div className="w-1/3 px-2">

                {/* Featured image file picker */}
                {/* required: !post → image is required only when CREATING (not editing) */}
                <Input
                    label="Featured Image : "
                    type="file"
                    className="mb-4"
                    accept="image/*"   // only allow image files in the file picker
                    {...register("image", {
                        required: !post,  // required=true for new posts, required=false when editing
                    })}
                />

                {/* Show the existing image preview ONLY in edit mode */}
                {/* "post &&" means this block renders only if we are editing */}
                {post && (
                    <div className="w-full mb-4">
                        <img
                            src={appwriteService.getFilePreview(post.featuredImage)} // fetch image URL from Appwrite
                            alt={post.title}
                            className="rounded-lg"
                        />
                    </div>
                )}

                {/* Status dropdown — "active" posts are visible, "inactive" are hidden */}
                <Select
                    options={[
                        { value: "active",   label: "Active" },   // post is publicly visible
                        { value: "inactive", label: "Inactive" },  // post is hidden/draft
                    ]}
                    label="Status"
                    className="mb-4"
                    {...register("status", {
                        required: true, // must choose a status before submitting
                    })}
                />

                {/* Submit button */}
                {/* Changes color and label based on mode: blue=Update, green=Submit */}
                <Button
                    type="submit"
                    bgColor={post ? "bg-blue-600" : "bg-green-600"} // blue when editing, green when creating
                    className="w-full"
                >
                    {post ? "Update" : "Submit"} {/* label changes based on mode */}
                </Button>
            </div>
        </form>
    )
}

export default PostForm
