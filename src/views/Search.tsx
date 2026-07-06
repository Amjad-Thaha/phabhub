import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MockDB } from '../services/db';
import type { User } from '../services/db';
import { getInitialsAvatar } from '../utils/images';

export function Search({ currentUser }: { currentUser: User }) {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<User[]>([]);

  const handleSearch = (val: string) => {
    setQuery(val);
    if (val.trim()) {
      setResults(MockDB.searchUsers(currentUser.uname, val));
    } else {
      setResults([]);
    }
  };

  return (
    <div className="search-container" style={{ marginTop: '90px' }}>
      <div className="search-box">
        <input 
          type="text" 
          placeholder="Search creators..." 
          autoComplete="off"
          value={query}
          onChange={e => handleSearch(e.target.value)}
        />
        {query && (
          <div className="result">
            {results.length > 0 ? (
              results.map(user => {
                const about = MockDB.getAbout(user.uname);
                const fullName = `${about.fname} ${about.lname}`.trim() || 'Full Name';
                const propic = user.propic || getInitialsAvatar(user.uname);
                return (
                  <div 
                    key={user.uname} 
                    className="result-item"
                    onClick={() => navigate(user.uname === currentUser.uname ? '/myprofile' : `/profile/${user.uname}`)}
                  >
                    <img 
                      src={propic} 
                      className="pro" 
                      alt="" 
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = getInitialsAvatar(user.uname);
                      }}
                    />
                    <div className="result-item-info">
                      <span className="r-uname">{user.uname}</span>
                      <span className="r-name">{fullName}</span>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="nres">No matches found</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
