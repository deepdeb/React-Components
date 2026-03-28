import { useEffect, useState } from 'react'

const CheckPrint = () => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        setCount(count + 1);
    }, [])
    
    return (
        <div>{count}</div>
    )
}

export default CheckPrint