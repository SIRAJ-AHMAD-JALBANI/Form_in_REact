import React, { useState } from 'react';

export const SuperheroForm = () => {
  const powerSourceOptions = [
    'Bitten by a strange creature',
    'Radioactive exposure',
    'Science experiment',
    'Alien heritage',
    'Ancient artifact discovery',
    'Other'
  ];

  const powersOptions = [
    'Super Strength',
    'Super Speed',
    'Flight',
    'Invisibility',
    'Telekinesis',
    'Other'
  ];

  const [heroName, setHeroName] = useState('');
  const [realName, setRealName] = useState('');
  const [powerSource, setPowerSource] = useState('');
  const [powers, setPowers] = useState([]);

  const handlePowersChange = e => {
    const { value, checked } = e.target;
    setPowers(checked ? [...powers, value] : powers.filter(p => p !== value));
  };

  // 🟢 Form Submit Handler
  const handleSubmit = e => {
    e.preventDefault(); // prevents page reload
    alert(`
      Superhero Name: ${heroName}
      Real Name: ${realName}
      Power Source: ${powerSource}
      Powers: ${powers.join(', ')}
    `);
  };

  // 🔵 Reset Button Handler
  const handleReset = () => {
    setHeroName('');
    setRealName('');
    setPowerSource('');
    setPowers([]);
  };

  return (
    <div className='form-wrap'>
      <h2>Superhero Application Form</h2>
      <p>Please complete all fields</p>
      <form onSubmit={handleSubmit}>
        <div className='section'>
          <label>
            Hero Name
            <input
              type='text'
              value={heroName}
              onChange={e => setHeroName(e.target.value)}
            />
          </label>
          <label>
            Real Name
            <input
              type='password'
              value={realName}
              onChange={e => setRealName(e.target.value)}
            />
          </label>
        </div>

        <label className='section column'>
          How did you get your powers?
          <select value={powerSource} onChange={e => setPowerSource(e.target.value)}>
            <option value=''>Select one</option>
            {powerSourceOptions.map(source => (
              <option key={source} value={source}>
                {source}
              </option>
            ))}
          </select>
        </label>

        <label className='section column'>
          List your powers (select all that apply):
          {powersOptions.map(power => (
            <label key={power}>
              <input
                type='checkbox'
                value={power}
                checked={powers.includes(power)}
                onChange={handlePowersChange}
              />
              <span>{power}</span>
            </label>
          ))}
        </label>

        {/* 🟡 Buttons */}
        <div className='section'>
          <button type='submit'>Submit</button>
          <button type='button' onClick={handleReset}>Reset</button>
        </div>

        {/* Display selected powers */}
        <div className='section'>
          <p><strong>Selected Powers:</strong> {powers.join(', ')}</p>
        </div>
      </form>
    </div>
  );
};
