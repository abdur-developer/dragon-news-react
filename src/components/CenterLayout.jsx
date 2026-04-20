import React from 'react';
import { CiShare2 } from 'react-icons/ci';
import { FaBookmark, FaEye, FaRegBookmark, FaStar } from 'react-icons/fa';
import { useLoaderData } from 'react-router-dom';

const CenterLayout = () => {
    const lodedData = useLoaderData();
    const { data } = lodedData;
    return (
        <div className='col-span-2'>
            <h4 className="text-black font-semibold">Dragon News Home</h4>
            <div className="flex gap-2 flex-col">
                {data.map((post) => (
                    <Post key={post._id} post={post} />
                ))}
            </div>
        </div>
    );
};
/**
{
    "_id": "0282e0e58a5c404fbd15261f11c2ab6a",
    "others_info": {
        "is_todays_pick": false,
        "is_trending": true
    },
    "category_id": "01",
    "rating": {
        "number": 4.5,
        "badge": "Excellent"
    },
    "total_view": 488,
    "title": "Biden Pledges Nearly $3 Billion To Ukraine In Largest U.S. Military Aid Package Yet",
    
    "thumbnail_url": "https://i.ibb.co/QnwC4sG/unsplash-Eh-Tc-C9s-YXsw-11.png",
    "image_url": "https://i.ibb.co/M23fhxm/unsplash-Eh-Tc-C9s-YXsw.png",
    "details": "Wednesday, August 24, 2022 | Tag Cloud Tags: Biden, EU, Euro, Europe, Joe Biden, Military, News, Russia, Security, UK, Ukraine, United States, Worthy News (Worthy News) – U.S. President Joe Biden has announced nearly $3 billion in new U.S. military aid for Kyiv as Ukraine marked its independence day six months after Russia invaded the country.'The United States of America is committed to supporting the people of Ukraine as they continue the fight to defend their sovereignty. As part of that commitment, I am proud to announce our biggest tranche of security assistance to date: approximately $2."
}
 */
const Post = ({ post }) => {
    console.log(post);
    return (
        <div className="border border-gray-200 rounded">
            <div className="flex bg-gray-200 p-2 gap-1">
                <img src={post.author.img} className='w-10 h-10 rounded-full' />
                <div className="">
                    <h3 className="font-bold text-black">{post.author.name}</h3>
                    <p className="text-gray-500 text-sm">{post.author.published_date}</p>
                </div>
                <div className="flex items-center ml-auto gap-1">
                    {/* <FaBookmark/> */}
                    <FaRegBookmark />
                    <CiShare2 />
                </div>
            </div>
            <div className="p-2">
                <h2 className="text-sm lg:text-2xl font-bold">{post.title}</h2>
                <img src={post.thumbnail_url} alt="" className="w-full h-40 lg:h-60 object-cover rounded" />
                <p className="text-gray-500 text-sm max-h-20 overflow-hidden">{post.details}</p>
                <span className='text-orange-500 text-sm font-bold'>Read More</span>
                <hr className='text-gray-400' />
                <div className="flex justify-between items-center">
                    <div className="flex items-center">
                    {[...Array(Math.round(post.rating.number || 0))].map((_, index) => (
                        <FaStar key={index} className='text-orange-500 text-xs'/>
                    ))}
                    </div>
                    <div className="flex items-center">
                        <FaEye/>
                        <span className="text-gray-400">{post.total_view}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default CenterLayout;