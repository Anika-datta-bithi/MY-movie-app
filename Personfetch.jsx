import React, { useEffect, useState } from 'react';

const Personfetch = () => {

    const [user,setUser]=useState([]);

    useEffect(()=>{
              fetch('../public/person.json').then(res=>res.json).then(data=>setUser(data));
    },[])
    return (
        <div>
            <h1>{user.length}</h1>
        </div>
    );
};

export default Personfetch;