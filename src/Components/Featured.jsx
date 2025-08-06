import react from 'react'


const Featured = () => {
    return(
        <>
        <section className='featured'>
            <div className='featured1'>
                <button className='aboutbutton'><img src="\images\fi_10760660.svg" alt="" />FEATURED</button>
                <h1>ALL THE FEATURES <br /> IN ONE APP</h1>
                
                    <p> . Get 3% cash back on everyday purchases, 2% on  everything else4</p>
                    <p> . Extra Spending Power when you have Rewards Checking  through Upgrade6</p>
                
                <button className='featuredbutton'>Get Started</button>
            </div>
            <div className='featured2'>
                <img src="\images\Services V-3 1.png" alt="" />
                <img src="\images\24 1.png" alt="" />
            </div>
        </section>
       
        </>
    )
}



export default Featured