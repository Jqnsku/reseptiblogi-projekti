import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import axios from 'axios'
import { supabase } from '../supabaseClient'
import kello from '../assets/kello.svg'
import ihminen from '../assets/ihminen.svg'
import nuoli from '../assets/nuoli.svg'

function KaikkiReseptit({ recipes = [] }) {

    const [search, setSearch] = useState('')

    const navigate = useNavigate()

    const filtered = recipes.filter(recipe =>
        recipe.title?.toLowerCase().includes(search.toLowerCase())
    )

    return (
        <div className='kaikkireseptit-sisalto'>

            <div className='kaikkireseptit-esittely'>
                <div className='otsikko-viivoilla'>
                    <span></span>
                    <p> Kaikki reseptit </p>
                    <span></span>
                </div>

                <div className='esittelyteksti'>
                    <p>Kaipaatko inspiraatiota seuraavaan ateriaan?
                        Tutustu kaikkiin resepteihimme ja löydä uusia suosikkeja arkeen ja juhlaan.
                    </p>
                </div>
            </div>

            <div className='otsikko-palkki'>
                <input
                    className='hakupalkki'
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder='Hae reseptejä...'
                />
            </div>

            <div className='takaisin-nappi'>
                <Link to='/'>
                    <img src={nuoli} alt='takaisin' className='nuoli-icon' />
                    Takaisin etusivulle
                </Link>
            </div>

            <div className='reseptit'>
                {filtered.map(recipe => (
                    <div
                        className='resepti'
                        key={recipe.recipe_id}
                        onClick={() => navigate(`/recipe/${recipe.recipe_id}`, { state: { from: "/recipes" } })}
                    >
                        <div className='kaikkiReseptit'>

                            <img className="kuvat"
                                src={recipe.image_url}
                                alt={recipe.title}
                            />

                            <div className='otsikko-kuvaus'>
                                <p className='reseptikortti-otsikko'> {recipe.title}</p>
                                <p className='reseptikortti-kuvaus'> {recipe.description}</p>



                                <div className='resepti-info'>
                                    <div className='info'>
                                        <div className='kortti-tieto'>
                                            <img src={kello} alt='kello' className='kello-icon' />
                                            <div className='määrä'> {recipe.prep_time} minuuttia </div>
                                        </div>
                                    </div>

                                    <div className='kortti-info'>
                                        <div className='tieto'>
                                            <img src={ihminen} alt='ihminen' className='ihminen-icon' />
                                            <div className='määrä'> {recipe.servings} annoksia </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

        </div>
    )
}

export default KaikkiReseptit