import { useState, useEffect } from 'react';
import { 
  HashRouter as Router, 
  Routes, 
  Route, 
  Navigate 
} from 'react-router-dom';
import type { User } from './services/db';

// Layout wrapper
import { Layout } from './components/Layout';

// Sub views and pages
import { Login } from './views/Login';
import { Signup } from './views/Signup';
import { Discover } from './views/Discover';
import { ControlCenter } from './views/ControlCenter';
import { PostUpload } from './views/PostUpload';
import { MyProfile } from './views/MyProfile';
import { UserProfile } from './views/UserProfile';
import { Notifications } from './views/Notifications';
import { EditProfile } from './views/EditProfile';
import { BlockedUsers } from './views/BlockedUsers';
import { Comments } from './views/Comments';
import { Search } from './views/Search';
import { PicsView } from './views/PicsView';
import { ChangePass } from './views/ChangePass';
import { CropDP } from './views/CropDP';
import { FollowList } from './views/FollowList';
import { BlockedScreen } from './views/BlockedScreen';
import { LegacyRedirector } from './views/LegacyRedirector';

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const session = sessionStorage.getItem('currentUser');
    if (session) {
      const parsed = JSON.parse(session);
      setCurrentUser(parsed);
    }
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div style={{ display: 'flex', height: '100vh', alignItems: 'center', justifyContent: 'center', fontSize: '20px', background: '#090b11', color: 'white' }}>
        Loading Phabhub...
      </div>
    );
  }

  return (
    <Router>
      <Layout currentUser={currentUser}>
        <Routes>
          {/* Public Routes */}
          <Route 
            path="/login" 
            element={currentUser ? <Navigate to="/discover" replace /> : <Login setCurrentUser={setCurrentUser} />} 
          />
          <Route 
            path="/signup" 
            element={currentUser ? <Navigate to="/discover" replace /> : <Signup setCurrentUser={setCurrentUser} />} 
          />

          {/* Social Network Routes */}
          <Route 
            path="/discover" 
            element={currentUser ? <Discover currentUser={currentUser} /> : <Navigate to="/login" replace />} 
          />
          <Route 
            path="/ccenter" 
            element={currentUser ? <ControlCenter setCurrentUser={setCurrentUser} /> : <Navigate to="/login" replace />} 
          />
          <Route 
            path="/post" 
            element={currentUser ? <PostUpload currentUser={currentUser} /> : <Navigate to="/login" replace />} 
          />
          <Route 
            path="/myprofile" 
            element={currentUser ? <MyProfile currentUser={currentUser} /> : <Navigate to="/login" replace />} 
          />
          <Route 
            path="/profile/:uname" 
            element={currentUser ? <UserProfile currentUser={currentUser} /> : <Navigate to="/login" replace />} 
          />
          <Route 
            path="/notifications" 
            element={currentUser ? <Notifications currentUser={currentUser} /> : <Navigate to="/login" replace />} 
          />
          <Route 
            path="/edit" 
            element={currentUser ? <EditProfile currentUser={currentUser} /> : <Navigate to="/login" replace />} 
          />
          <Route 
            path="/blocked" 
            element={currentUser ? <BlockedUsers currentUser={currentUser} /> : <Navigate to="/login" replace />} 
          />
          <Route 
            path="/comments/:pid" 
            element={currentUser ? <Comments currentUser={currentUser} /> : <Navigate to="/login" replace />} 
          />
          <Route 
            path="/search" 
            element={currentUser ? <Search currentUser={currentUser} /> : <Navigate to="/login" replace />} 
          />
          <Route 
            path="/pics" 
            element={currentUser ? <PicsView currentUser={currentUser} /> : <Navigate to="/login" replace />} 
          />
          <Route 
            path="/pics/:uname" 
            element={currentUser ? <PicsView currentUser={currentUser} /> : <Navigate to="/login" replace />} 
          />
          <Route 
            path="/changepass" 
            element={currentUser ? <ChangePass currentUser={currentUser} /> : <Navigate to="/login" replace />} 
          />
          <Route 
            path="/crop" 
            element={currentUser ? <CropDP currentUser={currentUser} setCurrentUser={setCurrentUser} /> : <Navigate to="/login" replace />} 
          />
          <Route 
            path="/following" 
            element={currentUser ? <FollowList currentUser={currentUser} type="following" /> : <Navigate to="/login" replace />} 
          />
          <Route 
            path="/followers" 
            element={currentUser ? <FollowList currentUser={currentUser} type="followers" /> : <Navigate to="/login" replace />} 
          />
          <Route path="/blocked-screen" element={<BlockedScreen />} />

          {/* Legacy PHP route fallbacks */}
          <Route 
            path="/*.php" 
            element={<LegacyRedirector currentUser={currentUser} />} 
          />
          <Route 
            path="/crop/*.html" 
            element={<LegacyRedirector currentUser={currentUser} />} 
          />

          {/* Fallback */}
          <Route 
            path="*" 
            element={<Navigate to={currentUser ? "/discover" : "/login"} replace />} 
          />
        </Routes>
      </Layout>
    </Router>
  );
}
