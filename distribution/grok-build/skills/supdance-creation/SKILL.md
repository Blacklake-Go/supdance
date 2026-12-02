---
name: supdance-creation
description: Use SupDance to quote and create product images, video or storyboard shots, or to find tasks, projects and assets from a linked SupDance account.
metadata:
  display_name: Supdance 剧本分镜大师
  display_name_en: "Supdance Script & Storyboard Master"
  display_description: 使用同一个 SupDance 账号报价、生成、查看任务并浏览作品。
---

# Supdance 剧本分镜大师 · Supdance Script & Storyboard Master

- This skill uses https://www.supdance.com/ for creation, projects, generation and assets. Use the Supdance connector for that same website.
- Use `open_supdance_studio` to open the workspace without creating a task. Connect the user's own www.supdance.com account through the host's OAuth prompt.
- If the host has no SupDance connection, you can help plan prompts, briefs and shot lists. Guide the user to connect SupDance for account data and generation. If authorization expired, reconnect through the host.
- For a paid image or video, get account-specific model parameters with `get_creation_capabilities`, then call `get_generation_quote` with the exact draft. Display the quoted credits (1 credit = 1,000,000 microcredits) and its expiry. Wait for explicit user approval before submitting. Use the Studio link for any approval or file selection the host cannot display.
- Use the corresponding image or video tool only with the approved quote and unchanged generation arguments. For a saved storyboard shot, include both the project and shot in the quote and use `generate_storyboard_shot`.
- If the connector returns `confirmation_required`, show the returned approval link. The user confirms there with the same account. Retry with the same request ID and original parameters only after the user approves. If the quote expired or changed, get a fresh quote and ask again.
- Keep the original request ID through retries. Use `get_generation_status` to check a returned task ID. Report the observed state, including a failing or partial task, and do not start a replacement task automatically.
- Use `list_generations`, `list_projects` and `list_assets` for the linked account. Use `get_asset_download` for a short-lived link and share it only with the requesting user.
- Use `open_supdance_canvas` or https://www.supdance.com/canvas to open the main website's Infinite Canvas. Discover project canvases with `list_canvases` and read the selected canvas with `get_canvas_context`. After the user requests transfer of saved image or video results and chooses a canvas, call `prepare_supdance_canvas_handoff` and give them the returned link to open. For an existing website creation conversation, use its Continue on Canvas action to retain the conversation and assets.
- Use the official web workspace when the host has no embedded view. Do not ask for passwords, API keys, or access tokens in the conversation.
