// SHA-1 helper using Web Crypto API
export async function sha1(str: string): Promise<string> {
  const buffer = new TextEncoder().encode(str);
  const hashBuffer = await crypto.subtle.digest("SHA-1", buffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, "0")).join("");
}

// --- CORE SCHEMA INTERFACES ---
export interface User {
  uname: string;
  email: string;
  pass: string; // sha1 hash
  dob: string;
  gender: 'male' | 'female';
  propic: string;
  active: 'yes' | 'no';
}

export interface About {
  uname: string;
  fname: string;
  lname: string;
  des: string;
  phone: string;
}

export interface Post {
  id: number;
  user: string;
  date: string; // YYYY-MM-DD
  des: string;
  pic: string; // comma-separated string of image paths
}

export interface Like {
  id: number;
  user: string;
  pic: number; // post id
}

export interface Comment {
  id: number;
  pid: number; // post id
  user: string;
  comment: string;
}

export interface Follow {
  id: number;
  following: string;
  follower: string;
}

export interface Block {
  id: number;
  user: string;
  blocked: string;
}

export interface Notification {
  id: number;
  ufrom: string;
  user: string; // recipient username
  type: 'like' | 'comment';
  date: string; // YYYY-MM-DD
  path: number; // post id
  status: 'seen' | 'no';
}

export interface Outlet {
  id: number;
  user: string;
  name: string;
  pics: string; // comma-separated image strings
}

// --- INITIAL SEED DATA ---
const initialUsers: User[] = [
  {
    uname: 'Admin',
    email: 'admin@phabhub.com',
    pass: 'd033e22ae348aeb5660fc2140aec35850c4da997', // "admin"
    dob: '2004-08-21',
    gender: 'male',
    propic: 'dp/2020-05-121589301897.png',
    active: 'yes'
  },
  {
    uname: 'AjmalThaha',
    email: 'ajmalumayanalloor@gmail.com',
    pass: '55f9aaf9a436d5ced2f82428487f35c4432f41f3', // "ajmal"
    dob: '2009-08-25',
    gender: 'male',
    propic: 'dp/1588415211.png',
    active: 'yes'
  },
  {
    uname: 'AmjadThaha',
    email: 'amjadumayanalloor@gmail.com',
    pass: 'da82c16684a5885d761b082d6f140d4bb869ef6f', // "amjad"
    dob: '2004-08-21',
    gender: 'male',
    propic: 'dp/2020-05-211590062665.png',
    active: 'yes'
  }
];

const initialAbout: About[] = [
  {
    uname: 'Admin',
    fname: 'Admin',
    lname: 'Phabhub',
    des: 'I am the admin of PhabHub',
    phone: '12121212'
  },
  {
    uname: 'AjmalThaha',
    fname: 'Ajmal',
    lname: 'Thaha',
    des: 'I am happy!',
    phone: ''
  },
  {
    uname: 'AmjadThaha',
    fname: 'Amjad',
    lname: 'Thaha',
    des: 'I am Amjad Thaha',
    phone: ''
  }
];

const initialFollows: Follow[] = [
  { id: 1, following: 'AjmalThaha', follower: 'AmjadThaha' },
  { id: 2, following: 'AmjadThaha', follower: 'AjmalThaha' },
  { id: 5, following: 'Admin', follower: 'AmjadThaha' },
  { id: 6, following: 'Admin', follower: 'AjmalThaha' },
  { id: 57, following: 'AjmalThaha', follower: 'Admin' }
];

const initialBlocks: Block[] = [
  { id: 6, user: 'AmjadThaha', blocked: 'Admin' }
];

const initialPosts: Post[] = [
  {
    id: 1,
    user: 'AmjadThaha',
    date: '2020-04-27',
    des: 'Photos collection',
    pic: 'pics/user1.jpg,pics/user2.jpg,pics/user3.jpg,pics/user5.jpg,pics/user4.jpg'
  },
  {
    id: 2,
    user: 'AmjadThaha',
    date: '2020-05-05',
    des: 'Hello world!',
    pic: 'pics/user3.jpg,pics/user4.jpg'
  },
  {
    id: 3,
    user: 'AmjadThaha',
    date: '2020-05-05',
    des: 'Krish character design',
    pic: 'pics/user1.jpg'
  },
  {
    id: 16,
    user: 'AjmalThaha',
    date: '2020-05-09',
    des: 'Check out this design!',
    pic: 'pics/2020-05-0915890130853.jpg'
  },
  {
    id: 17,
    user: 'AjmalThaha',
    date: '2020-05-10',
    des: 'Cartoon works',
    pic: 'pics/2020-05-1015890959161.jpg,pics/2020-05-1015890959162.jpg,pics/2020-05-1015890959163.jpg'
  },
  {
    id: 18,
    user: 'Admin',
    date: '2020-05-12',
    des: 'Admin post',
    pic: 'pics/2020-05-1215893021604.jpg'
  },
  {
    id: 19,
    user: 'Admin',
    date: '2020-05-12',
    des: 'My favorites list',
    pic: 'pics/2020-05-1215893021772.jpg,pics/2020-05-1215893021773.jpg'
  }
];

const initialLikes: Like[] = [
  { id: 4, user: 'Admin', pic: 13 },
  { id: 5, user: 'Admin', pic: 25 },
  { id: 6, user: 'Admin', pic: 19 },
  { id: 7, user: 'AmjadThaha', pic: 19 },
  { id: 11, user: 'AjmalThaha', pic: 1 },
  { id: 15, user: 'AjmalThaha', pic: 19 }
];

const initialComments: Comment[] = [
  { id: 1, pid: 19, user: 'Admin', comment: 'Hi CR7!' },
  { id: 3, pid: 19, user: 'Admin', comment: 'hello' },
  { id: 9, pid: 1, user: 'Admin', comment: 'Bollywood style!' },
  { id: 10, pid: 1, user: 'Admin', comment: 'Hello there' }
];

const initialNotifications: Notification[] = [
  { id: 2, ufrom: 'Admin', user: 'AmjadThaha', type: 'like', date: '2020-05-13', path: 13, status: 'seen' },
  { id: 3, ufrom: 'Admin', user: 'AmjadThaha', type: 'like', date: '2020-05-13', path: 19, status: 'seen' },
  { id: 5, ufrom: 'AmjadThaha', user: 'Admin', type: 'like', date: '2020-05-13', path: 19, status: 'seen' },
  { id: 9, ufrom: 'AjmalThaha', user: 'AmjadThaha', type: 'like', date: '2020-05-13', path: 1, status: 'seen' },
  { id: 18, ufrom: 'AjmalThaha', user: 'Admin', type: 'like', date: '2020-05-21', path: 19, status: 'seen' }
];

// --- DB SERVICE CLASS ---
class MockDBService {
  private initStorage() {
    if (!localStorage.getItem('users')) {
      localStorage.setItem('users', JSON.stringify(initialUsers));
    } else {
      // Robustness patch: Update legacy user password hashes in localStorage if found
      try {
        const users: User[] = JSON.parse(localStorage.getItem('users') || '[]');
        let updated = false;
        users.forEach(u => {
          if (u.uname === 'AmjadThaha' && u.pass === 'b90be21cb35621733b4b7477120130642598cfa2') {
            u.pass = 'da82c16684a5885d761b082d6f140d4bb869ef6f'; // "amjad"
            updated = true;
          }
        });
        if (updated) {
          localStorage.setItem('users', JSON.stringify(users));
        }
      } catch (e) {
        console.error('Failed to patch localStorage users', e);
      }
    }
    if (!localStorage.getItem('about')) {
      localStorage.setItem('about', JSON.stringify(initialAbout));
    }
    if (!localStorage.getItem('follows')) {
      localStorage.setItem('follows', JSON.stringify(initialFollows));
    }
    if (!localStorage.getItem('blocks')) {
      localStorage.setItem('blocks', JSON.stringify(initialBlocks));
    }
    if (!localStorage.getItem('posts')) {
      localStorage.setItem('posts', JSON.stringify(initialPosts));
    }
    if (!localStorage.getItem('likes')) {
      localStorage.setItem('likes', JSON.stringify(initialLikes));
    }
    if (!localStorage.getItem('comments')) {
      localStorage.setItem('comments', JSON.stringify(initialComments));
    }
    if (!localStorage.getItem('notifications')) {
      localStorage.setItem('notifications', JSON.stringify(initialNotifications));
    }
  }

  constructor() {
    this.initStorage();
  }

  // Generic Getters/Setters helper
  private getTable<T>(name: string): T[] {
    return JSON.parse(localStorage.getItem(name) || '[]');
  }

  private saveTable<T>(name: string, data: T[]) {
    localStorage.setItem(name, JSON.stringify(data));
  }

  // Users
  getUsers(): User[] {
    return this.getTable<User>('users');
  }

  getUser(uname: string): User | undefined {
    return this.getUsers().find(u => u.uname.toLowerCase() === uname.toLowerCase());
  }

  getUserByEmail(email: string): User | undefined {
    return this.getUsers().find(u => u.email.toLowerCase() === email.toLowerCase());
  }

  createUser(uname: string, email: string, passHash: string, dob: string, gender: 'male' | 'female'): User | null {
    const users = this.getUsers();
    if (users.find(u => u.uname.toLowerCase() === uname.toLowerCase() || u.email.toLowerCase() === email.toLowerCase())) {
      return null;
    }
    const newUser: User = {
      uname,
      email,
      pass: passHash,
      dob,
      gender,
      propic: '',
      active: 'yes'
    };
    users.push(newUser);
    this.saveTable('users', users);
    
    return newUser;
  }

  updateProfilePic(uname: string, propicBase64: string) {
    const users = this.getUsers();
    const index = users.findIndex(u => u.uname === uname);
    if (index !== -1) {
      users[index].propic = propicBase64;
      this.saveTable('users', users);
    }
  }

  // About info
  getAbout(uname: string): About {
    const aboutList = this.getTable<About>('about');
    let about = aboutList.find(a => a.uname === uname);
    if (!about) {
      about = { uname, fname: '', lname: '', des: '', phone: '' };
    }
    return about;
  }

  saveAbout(uname: string, fname: string, lname: string, des: string, phone: string) {
    const aboutList = this.getTable<About>('about');
    const index = aboutList.findIndex(a => a.uname === uname);
    const newAbout: About = { uname, fname, lname, des, phone };
    if (index === -1) {
      aboutList.push(newAbout);
    } else {
      aboutList[index] = newAbout;
    }
    this.saveTable('about', aboutList);
  }

  // Followers / Following
  getFollows(): Follow[] {
    return this.getTable<Follow>('follows');
  }

  isFollowing(follower: string, following: string): boolean {
    return this.getFollows().some(f => f.follower === follower && f.following === following);
  }

  toggleFollow(follower: string, following: string) {
    let follows = this.getFollows();
    const existingIndex = follows.findIndex(f => f.follower === follower && f.following === following);
    if (existingIndex === -1) {
      const maxId = follows.reduce((max, f) => (f.id > max ? f.id : max), 0);
      follows.push({
        id: maxId + 1,
        follower,
        following
      });
    } else {
      follows = follows.filter(f => !(f.follower === follower && f.following === following));
    }
    this.saveTable('follows', follows);
  }

  getFollowersCount(username: string): number {
    return this.getFollows().filter(f => f.following === username).length;
  }

  getFollowingCount(username: string): number {
    return this.getFollows().filter(f => f.follower === username).length;
  }

  getFollowingList(username: string): string[] {
    return this.getFollows().filter(f => f.follower === username).map(f => f.following);
  }

  getFollowersList(username: string): string[] {
    return this.getFollows().filter(f => f.following === username).map(f => f.follower);
  }

  // Blocking
  getBlocks(): Block[] {
    return this.getTable<Block>('blocks');
  }

  isBlocked(user: string, blocked: string): boolean {
    return this.getBlocks().some(b => b.user === user && b.blocked === blocked);
  }

  toggleBlock(user: string, blocked: string) {
    let blocks = this.getBlocks();
    const existingIndex = blocks.findIndex(b => b.user === user && b.blocked === blocked);
    if (existingIndex === -1) {
      const maxId = blocks.reduce((max, b) => (b.id > max ? b.id : max), 0);
      blocks.push({
        id: maxId + 1,
        user,
        blocked
      });
      // If blocking, remove any follow relationships between them
      let follows = this.getFollows();
      follows = follows.filter(
        f => !(
          (f.follower === user && f.following === blocked) ||
          (f.follower === blocked && f.following === user)
        )
      );
      this.saveTable('follows', follows);
    } else {
      blocks = blocks.filter(b => !(b.user === user && b.blocked === blocked));
    }
    this.saveTable('blocks', blocks);
  }

  getBlockedList(username: string): string[] {
    return this.getBlocks().filter(b => b.user === username).map(b => b.blocked);
  }

  // Posts
  getPosts(): Post[] {
    return this.getTable<Post>('posts');
  }

  getPostById(id: number): Post | undefined {
    return this.getPosts().find(p => p.id === id);
  }

  createPost(user: string, des: string, picsBase64: string[]): Post {
    const posts = this.getPosts();
    const maxId = posts.reduce((max, p) => (p.id > max ? p.id : max), 0);
    const newPost: Post = {
      id: maxId + 1,
      user,
      date: new Date().toISOString().split('T')[0], // YYYY-MM-DD
      des,
      pic: picsBase64.join('|')
    };
    posts.unshift(newPost); // Add to beginning of feed
    this.saveTable('posts', posts);
    
    return newPost;
  }

  getUserPostsCount(username: string): number {
    return this.getPosts().filter(p => p.user === username).length;
  }

  // Feed (discover): posts from followed users, sorted by id desc. 
  // Excludes posts from users who blocked current user, or whom current user blocked.
  getDiscoverFeed(username: string): Post[] {
    const following = this.getFollowingList(username);
    const blockedUsers = [
      ...this.getBlockedList(username), // users blocked by me
      ...this.getBlocks().filter(b => b.blocked === username).map(b => b.user) // users who blocked me
    ];
    return this.getPosts()
      .filter(p => following.includes(p.user) && !blockedUsers.includes(p.user))
      .sort((a, b) => b.id - a.id);
  }

  getUserPosts(targetUser: string): Post[] {
    return this.getPosts()
      .filter(p => p.user === targetUser)
      .sort((a, b) => b.id - a.id);
  }

  // Likes
  getLikes(): Like[] {
    return this.getTable<Like>('likes');
  }

  getPostLikesCount(postId: number): number {
    return this.getLikes().filter(l => l.pic === postId).length;
  }

  isPostLikedByUser(postId: number, username: string): boolean {
    return this.getLikes().some(l => l.pic === postId && l.user === username);
  }

  toggleLike(postId: number, username: string) {
    let likes = this.getLikes();
    const existingIndex = likes.findIndex(l => l.pic === postId && l.user === username);
    const post = this.getPostById(postId);

    if (existingIndex === -1) {
      const maxId = likes.reduce((max, l) => (l.id > max ? l.id : max), 0);
      likes.push({
        id: maxId + 1,
        user: username,
        pic: postId
      });
      this.saveTable('likes', likes);

      // Create notification
      if (post && post.user !== username) {
        this.addNotification(username, post.user, 'like', postId);
      }
    } else {
      likes = likes.filter(l => !(l.pic === postId && l.user === username));
      this.saveTable('likes', likes);

      // Remove notification
      if (post) {
        this.removeNotification(username, post.user, 'like', postId);
      }
    }
  }

  // Comments
  getComments(postId: number): Comment[] {
    return this.getTable<Comment>('comments')
      .filter(c => c.pid === postId)
      .sort((a, b) => b.id - a.id);
  }

  addComment(postId: number, username: string, commentText: string) {
    if (!commentText.trim()) return;
    const comments = this.getTable<Comment>('comments');
    const maxId = comments.reduce((max, c) => (c.id > max ? c.id : max), 0);
    const newComment: Comment = {
      id: maxId + 1,
      pid: postId,
      user: username,
      comment: commentText
    };
    comments.push(newComment);
    this.saveTable('comments', comments);

    // Create notification
    const post = this.getPostById(postId);
    if (post && post.user !== username) {
      this.addNotification(username, post.user, 'comment', postId);
    }
  }

  getCommentsCount(postId: number): number {
    return this.getTable<Comment>('comments').filter(c => c.pid === postId).length;
  }

  // Notifications
  getNotifications(username: string): Notification[] {
    return this.getTable<Notification>('notifications')
      .filter(n => n.user === username)
      .sort((a, b) => b.id - a.id);
  }

  addNotification(ufrom: string, user: string, type: 'like' | 'comment', path: number) {
    const notifications = this.getTable<Notification>('notifications');
    const maxId = notifications.reduce((max, n) => (n.id > max ? n.id : max), 0);
    const newNoti: Notification = {
      id: maxId + 1,
      ufrom,
      user,
      type,
      date: new Date().toISOString().split('T')[0],
      path,
      status: 'no'
    };
    notifications.push(newNoti);
    this.saveTable('notifications', notifications);
  }

  removeNotification(ufrom: string, user: string, type: 'like' | 'comment', path: number) {
    let notifications = this.getTable<Notification>('notifications');
    notifications = notifications.filter(n => !(n.ufrom === ufrom && n.user === user && n.type === type && n.path === path));
    this.saveTable('notifications', notifications);
  }

  markNotificationSeen(id: number) {
    const notifications = this.getTable<Notification>('notifications');
    const index = notifications.findIndex(n => n.id === id);
    if (index !== -1) {
      notifications[index].status = 'seen';
      this.saveTable('notifications', notifications);
    }
  }

  clearNotifications(username: string) {
    const notifications = this.getTable<Notification>('notifications');
    notifications.forEach(n => {
      if (n.user === username) {
        n.status = 'seen';
      }
    });
    this.saveTable('notifications', notifications);
  }

  // Suggested Users
  getSuggestedUsers(username: string): User[] {
    const following = this.getFollowingList(username);
    const blocked = this.getBlockedList(username);
    const blockers = this.getBlocks().filter(b => b.blocked === username).map(b => b.user);

    // Users who are not currently followed, not the current user, and not blocked or blockers
    return this.getUsers().filter(
      u =>
        u.uname !== username &&
        !following.includes(u.uname) &&
        !blocked.includes(u.uname) &&
        !blockers.includes(u.uname)
    );
  }

  // Search users
  searchUsers(username: string, query: string): User[] {
    if (!query.trim()) return [];
    const blocked = this.getBlockedList(username);
    const blockers = this.getBlocks().filter(b => b.blocked === username).map(b => b.user);

    return this.getUsers().filter(
      u =>
        u.uname.toLowerCase().startsWith(query.toLowerCase()) &&
        !blocked.includes(u.uname) &&
        !blockers.includes(u.uname)
    );
  }

  // Change Password
  updatePassword(uname: string, passHash: string) {
    const users = this.getUsers();
    const index = users.findIndex(u => u.uname === uname);
    if (index !== -1) {
      users[index].pass = passHash;
      this.saveTable('users', users);
    }
  }

  // --- OUTLETS MANAGEMENT ---
  getOutlets(): Outlet[] {
    const outlets = this.getTable<Outlet>('outlets');
    const clean = outlets.filter(o => o.id !== 1 && o.id !== 2 && o.id !== 3);
    if (clean.length !== outlets.length) {
      this.saveTable('outlets', clean);
    }
    return clean;
  }

  createOutlet(user: string, name: string, pics: string[]) {
    const outlets = this.getOutlets();
    const newOutlet: Outlet = {
      id: Date.now(),
      user,
      name,
      pics: pics.join('|')
    };
    outlets.push(newOutlet);
    this.saveTable('outlets', outlets);
    return newOutlet;
  }

  deleteOutlet(id: number) {
    let outlets = this.getOutlets();
    outlets = outlets.filter(o => o.id !== id);
    this.saveTable('outlets', outlets);
  }
}

export const MockDB = new MockDBService();
