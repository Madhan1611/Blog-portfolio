app.get('/api/blogs', async (req, res, next) => {
  // Drafts and unpublished content are only available to authenticated admins.
  if (req.query.admin === 'true') return requireAuth(req, res, () => requireAdmin(req, res, next));
  next();
}, async (req, res) => {
  try {
    const filter = req.query.admin === 'true' ? {} : { published: true };
    const posts = await Blog.find(filter).sort({ createdAt: -1 }).lean();
    res.json(posts);
  } catch (err) { res.status(500).json({ message: 'Unable to fetch posts.' }); }
});