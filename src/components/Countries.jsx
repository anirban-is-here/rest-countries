import React, { use, useState } from 'react';
import Country from './Country';

const Countries = ({allData}) => {
    const countriesData = use(allData);
    const  countries = countriesData.countries;

    const [countryVisited, setCountryVisited] = useState ([]);
    const [visitedFlag, setVisitedFlag] = useState([]);

    const handleVisitedFlag = (country) => {
        
        const newVisitedFlag = [...visitedFlag, country];
        setVisitedFlag(newVisitedFlag);
        
    }
    const handleCountryVisited = (country) => {
        
        const newVisitedCountries = [...countryVisited, country];
        setCountryVisited (newVisitedCountries);
    }

    return (
        <div>
            <h1>In the countries: {countries.length}</h1>
            <h3>Total Country visited: {countryVisited.length}</h3>
            <div>
              
            </div>
            <ol>
                {
                    countryVisited.map(country=> <li key = {country.cca3.cca3}>{country.name.common}</li>)
                }
            </ol>

            <div className='visited-flag'>
                {
                    visitedFlag.map((flag,index) => <img className='flags' key = {index} src={flag}></img> )
                }
            </div>


            <div className='countries'>
            
            {
                countries.map(country => 
                <Country key ={country.cca3.cca3} 
                country={country} 
                handleCountryVisited = {handleCountryVisited}
                handleVisitedFlag = {handleVisitedFlag}>

                </Country>)
            }
            
            
        </div>
        </div>
    );
};

export default Countries;