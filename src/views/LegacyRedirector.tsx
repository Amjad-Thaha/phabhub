
import { Navigate, useLocation } from 'react-router-dom';
import type { User } from '../services/db';

export function LegacyRedirector({ currentUser }: { currentUser: User | null }) {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);

  if (location.pathname.includes('index.php')) return <Navigate to="/login" replace />;
  if (location.pathname.includes('signup.php')) return <Navigate to="/signup" replace />;
  if (location.pathname.includes('discover.php')) return <Navigate to="/discover" replace />;
  if (location.pathname.includes('ccenter.php')) return <Navigate to="/ccenter" replace />;
  if (location.pathname.includes('post.php')) return <Navigate to="/post" replace />;
  if (location.pathname.includes('myprofile.php')) return <Navigate to="/myprofile" replace />;
  
  if (location.pathname.includes('profile.php')) {
    const u = queryParams.get('u');
    return u ? <Navigate to={`/profile/${u}`} replace /> : <Navigate to="/discover" replace />;
  }
  if (location.pathname.includes('notification.php')) return <Navigate to="/notifications" replace />;
  if (location.pathname.includes('edit.php')) return <Navigate to="/edit" replace />;
  if (location.pathname.includes('blocked.php')) return <Navigate to="/blocked" replace />;
  
  if (location.pathname.includes('comment.php')) {
    const pid = queryParams.get('pid');
    return pid ? <Navigate to={`/comments/${pid}`} replace /> : <Navigate to="/discover" replace />;
  }
  if (location.pathname.includes('search.php')) return <Navigate to="/search" replace />;
  
  if (location.pathname.includes('pics.php') || location.pathname.includes('upics.php')) {
    const u = queryParams.get('u');
    return u ? <Navigate to={`/pics/${u}`} replace /> : <Navigate to={`/pics/${currentUser?.uname}`} replace />;
  }
  if (location.pathname.includes('changepass.php')) return <Navigate to="/changepass" replace />;
  if (location.pathname.includes('crop/')) return <Navigate to="/crop" replace />;

  return <Navigate to="/discover" replace />;
}
