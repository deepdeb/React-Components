import React, { useEffect, useState } from 'react'

const UserSearch = () => {
    const users = ['charles', 'Bob', 'steven', 'ruby', 'jessica', 'july', 'maria']
    const [filteredUser, setFilteredUser] = useState([]);
    const [searchTerm, setSearchTerm] = useState('')

    useEffect(() => {
        setFilteredUser(users)
    }, [])

    const handleChange = (e) => {
        const loweredWord = e.target.value.toLowerCase()
        setSearchTerm(loweredWord);
    }

    useEffect(() => {
        let newArr
        const timer = setTimeout(() => {
            newArr = users.filter((item) => item.toLowerCase().includes(searchTerm))
            setFilteredUser(newArr);
        }, 300)

        return () => clearTimeout(timer);
    }, [searchTerm])

    return (
        <div className='mt-5 text-center'>
            <input className='border border-gray-500 px-5 py-5 rounded-2xl mb-10' type='text' placeholder='search user...' onChange={handleChange} />
            {filteredUser.map(item => (
                <div key={item}>
                    {item}
                </div>
            ))}
        </div>
    )
}

export default UserSearch