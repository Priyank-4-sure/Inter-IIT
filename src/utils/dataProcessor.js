// Merge users into comments
export const mergeUsersWithComments = (users, comments) => {
  const usersById = Object.fromEntries(users.map(user => [user.id, user]));
  return comments.map(comment => ({
    ...comment,
    user: usersById[comment.user_id],
    children: []
  }));
};

// Build nested comment tree using parent_id
export const buildCommentTree = (comments) => {
  const commentMap = {};
  const rootComments = [];

  comments.forEach(comment => {
    commentMap[comment.id] = { ...comment, children: [] };
  });

  comments.forEach(comment => {
    if (comment.parent_id !== null) {
      if (commentMap[comment.parent_id]) {
        commentMap[comment.parent_id].children.push(commentMap[comment.id]);
      }
    } else {
      rootComments.push(commentMap[comment.id]);
    }
  });

  return rootComments;
};

// Recursive sorting based on a scoring function
export const sortCommentsRecursively = (comments) => {
  // Define your sorting function here
  const now = Date.now();

  // Calculate max age for normalization
  const maxAge = Math.max(...comments.map(c => now - new Date(c.created_at).getTime()));

  const weightUpvotes = 2;
  const weightReplies = 1;
  const weightRecency = 1;

  // Assign scores to comments based on your criteria
  comments.forEach(c => {
    const age = now - new Date(c.created_at).getTime();
    const recencyScore = 1 - age / maxAge; // 1 for newest, 0 for oldest

    c.score = (
      weightUpvotes * c.upvotes*Math.random() +
      weightReplies * c.children.length*Math.random() +
      weightRecency * recencyScore*Math.random()
    );
  });

  // Sort current level by score descending
  const sorted = [...comments].sort((a, b) => b.score - a.score);

  // Recursively sort children
  sorted.forEach(c => {
    if (c.children && c.children.length > 0) {
      c.children = sortCommentsRecursively(c.children);
    }
  });

  return sorted;
};
