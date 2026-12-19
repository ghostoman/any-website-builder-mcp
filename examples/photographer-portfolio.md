# Photographer portfolio with booking form

**Prompt**

> Make a portfolio for "Lark & Lane", a wedding photographer in Austin, Texas.
> Dark, editorial, large photos. Sections: portfolio grid, packages (Elopement $1,800, Full day $4,200, Destination from $6,500), about, reviews, FAQ, booking form.

**Expected tool calls**

1. `create_website`
2. `get_website`: reads section IDs such as `hero`, `pricing`, `contact`.
3. `preview_website` (desktop)

**Follow-ups using a section ID**

> In the booking form add a required select "Event type" with Wedding, Elopement, Engagement, and a date field "Wedding date".

`edit_website` with `block: "contact"`

> Add a FAQ item: "Do you travel?" – "Yes, anywhere in the US and Europe; travel is quoted separately."

`edit_website`
