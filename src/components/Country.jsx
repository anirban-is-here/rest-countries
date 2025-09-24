import React, { useState } from 'react';

const Country = ({country, handleCountryVisited, handleVisitedFlag}) => {
    

    const [visited, setVisited] = useState(false);


    const handleVisited = () => {
        setVisited(!visited);
        handleCountryVisited(country);
    }

    return (
        <div className={`country-card ${visited && 'country-visited'}`}>
            
            <img src={country.flags.flags.png} alt="" />
            <h4>Name: {country.name.common}</h4>
            <p>Population: {country.population.population}</p>
            <p>Area: {country.area.area} SKM # {country.area.area>30000 ? "Big Country":"Small Country"}</p>
            <button onClick={handleVisited}>
                {visited?"Visited":"Not Visited"}
            </button>
            <button onClick={() => {handleVisitedFlag(country?.flags?.flags?.png)}}>Add visited Flag</button>
        </div>
    );
};

export default Country;