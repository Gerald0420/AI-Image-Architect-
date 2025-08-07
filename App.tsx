import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { generateImage } from './services/geminiService';
import Header from './components/Header';
import ParameterSelector from './components/ParameterSelector';
import ImageDisplay from './components/ImageDisplay';
import { PARAMETER_OPTIONS, INITIAL_PARAMETERS, COMPOSITION_DEFINITIONS, CAMERA_DATA, ART_STYLES_DATA, ANGLE_DEFINITIONS } from './constants';
import { ParameterCategory, Parameters, Orientation, AspectRatio } from './types';

const App: React.FC = () => {
  const [parameters, setParameters] = useState<Parameters>(INITIAL_PARAMETERS);
  const [cameraSystem, setCameraSystem] = useState({
    cameraType: '',
    model: '',
    filmSensor: '',
  });
  const [orientation, setOrientation] = useState<Orientation>('Square');
  const [prompt, setPrompt] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [copySuccess, setCopySuccess] = useState<string>('');

  const aspectRatio: AspectRatio = orientation === 'Portrait' ? '9:16' : orientation === 'Landscape' ? '16:9' : '1:1';
  const isPhotographic = parameters.artCategory === 'Photographic';

  // DERIVED OPTIONS FOR CAMERA SYSTEM
  const cameraTypeOptions = useMemo(() => 
      [...new Set(CAMERA_DATA.map(d => d.cameraType))], 
      []
  );

  const modelOptions = useMemo(() => {
      if (!cameraSystem.cameraType) return [];
      return [...new Set(CAMERA_DATA
          .filter(d => d.cameraType === cameraSystem.cameraType)
          .map(d => d.model))];
  }, [cameraSystem.cameraType]);

  const filmSensorOptions = useMemo(() => {
      if (!cameraSystem.model) return [];
      return CAMERA_DATA
          .filter(d => d.cameraType === cameraSystem.cameraType && d.model === cameraSystem.model)
          .map(d => d.filmSensor);
  }, [cameraSystem.cameraType, cameraSystem.model]);

  // PROMPT GENERATION LOGIC
  useEffect(() => {
    const promptParts: string[] = [];

    if (parameters.subject) {
      promptParts.push(parameters.subject);
    }
    
    if (parameters.artCategory === 'Artistic Style') {
        const styleName = parameters.artStyle;
        if (styleName) {
            const styleData = ART_STYLES_DATA.find(s => s.name === styleName);
            promptParts.push(`In the style of ${styleName}${styleData ? `, ${styleData.description}` : ''}`);
        }
    } else if (isPhotographic) {
        const selectedSpec = CAMERA_DATA.find(d => 
            d.cameraType === cameraSystem.cameraType &&
            d.model === cameraSystem.model &&
            d.filmSensor === cameraSystem.filmSensor
        );
        if (selectedSpec?.description) {
            promptParts.push(selectedSpec.description);
        }
    }

    const compName = parameters.composition;
    if (compName && COMPOSITION_DEFINITIONS[compName]) {
      const compDef = COMPOSITION_DEFINITIONS[compName];
      promptParts.push(`Use ${compName}, a composition technique where ${compDef.charAt(0).toLowerCase() + compDef.slice(1)}`);
    }

    const angleName = parameters.angle;
    if (angleName && ANGLE_DEFINITIONS[angleName]) {
      promptParts.push(`From a ${angleName}, which is ${ANGLE_DEFINITIONS[angleName]}`);
    }

    const allParts = [...promptParts];
    if (orientation) {
      allParts.push(`${orientation} orientation (${aspectRatio})`);
    }
    
    setPrompt(allParts.join('. '));
  }, [parameters, orientation, aspectRatio, cameraSystem, isPhotographic]);

  const handleParameterChange = useCallback((category: ParameterCategory, value: string) => {
    setParameters(prev => {
        const newState = { ...prev, [category]: value };
        // When changing the main category, reset the other one
        if (category === ParameterCategory.ART_CATEGORY) {
            if (value === 'Photographic') {
                newState.artStyle = '';
            } else if (value === 'Artistic Style') {
                setCameraSystem({ cameraType: '', model: '', filmSensor: '' });
            }
        }
        return newState;
    });
  }, []);
  
  const handleCameraSystemChange = useCallback((field: keyof typeof cameraSystem, value: string) => {
    setCameraSystem(prev => {
        const newState = { ...prev, [field]: value };
        if (field === 'cameraType') {
            newState.model = '';
            newState.filmSensor = '';
        }
        if (field === 'model') {
            newState.filmSensor = '';
        }
        return newState;
    });
  }, []);

  const handleOrientationChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setOrientation(e.target.value as Orientation);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(prompt).then(() => {
        setCopySuccess('Copied!');
        setTimeout(() => setCopySuccess(''), 2000);
    }, () => {
        setCopySuccess('Failed to copy');
        setTimeout(() => setCopySuccess(''), 2000);
    });
  };

  const handleGenerateClick = async () => {
    if (!prompt) {
      setError("Prompt cannot be empty. Please select some parameters or write a custom prompt.");
      return;
    }
    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);
    try {
      const imageUrl = await generateImage(prompt, aspectRatio);
      setGeneratedImage(imageUrl);
    } catch (apiError: any) {
      setError(apiError.toString());
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleDownload = useCallback(() => {
    if (!generatedImage) return;
    const link = document.createElement('a');
    link.href = generatedImage;
    link.download = `ai-generated-${Date.now()}.jpeg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [generatedImage]);

  const selectClassName = "w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white disabled:opacity-60 disabled:cursor-not-allowed dark:disabled:bg-gray-700/50";
  const labelClassName = "font-medium text-gray-700 dark:text-gray-300";
  const descriptionBoxClassName = "mt-2 p-3 bg-gray-50 dark:bg-gray-700/60 rounded-md text-sm text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-600";
  const descriptionTitleClassName = "font-semibold text-gray-800 dark:text-gray-200";

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          <div className="flex flex-col gap-6 p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
            <h2 className="text-xl font-semibold text-gray-800 dark:text-white border-b border-gray-200 dark:border-gray-700 pb-2">1. Build Your Prompt</h2>
            
            <div className="flex flex-col gap-2">
                <label htmlFor="subject" className={labelClassName}>Subject</label>
                <textarea
                    id="subject"
                    value={parameters.subject}
                    onChange={(e) => handleParameterChange(ParameterCategory.SUBJECT, e.target.value)}
                    placeholder="e.g., A majestic lion with a flowing mane"
                    rows={3}
                    className="w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                />
            </div>

            <ParameterSelector
                label="Art Category"
                category={ParameterCategory.ART_CATEGORY}
                options={PARAMETER_OPTIONS[ParameterCategory.ART_CATEGORY]}
                value={parameters.artCategory}
                onChange={handleParameterChange}
              />

            {isPhotographic ? (
              <div className={`flex flex-col gap-4 p-4 border rounded-md dark:border-gray-600 bg-white dark:bg-gray-800`}>
                  <fieldset>
                      <legend className={`${labelClassName} w-full mb-2`}>Photographic Style</legend>
                      <div className="flex flex-col gap-4">
                          <div className="flex flex-col gap-2">
                              <label htmlFor="cameraType" className="font-medium text-gray-600 dark:text-gray-400 text-sm">Camera Type</label>
                              <select id="cameraType" value={cameraSystem.cameraType} onChange={(e) => handleCameraSystemChange('cameraType', e.target.value)} className={selectClassName}>
                                  <option value="">-- Select Camera Type --</option>
                                  {cameraTypeOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                              </select>
                          </div>
                          <div className="flex flex-col gap-2">
                              <label htmlFor="model" className="font-medium text-gray-600 dark:text-gray-400 text-sm">Model</label>
                              <select id="model" value={cameraSystem.model} onChange={(e) => handleCameraSystemChange('model', e.target.value)} disabled={!cameraSystem.cameraType} className={selectClassName}>
                                  <option value="">-- Select Model --</option>
                                  {modelOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                              </select>
                          </div>
                          <div className="flex flex-col gap-2">
                              <label htmlFor="filmSensor" className="font-medium text-gray-600 dark:text-gray-400 text-sm">Film/Sensor/Processing</label>
                              <select id="filmSensor" value={cameraSystem.filmSensor} onChange={(e) => handleCameraSystemChange('filmSensor', e.target.value)} disabled={!cameraSystem.model} className={selectClassName}>
                                  <option value="">-- Select Film/Sensor --</option>
                                  {filmSensorOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                              </select>
                          </div>
                      </div>
                  </fieldset>
              </div>
            ) : (
              <div>
                <ParameterSelector
                  label="Artistic Style"
                  category={ParameterCategory.ART_STYLE}
                  options={PARAMETER_OPTIONS[ParameterCategory.ART_STYLE]}
                  value={parameters.artStyle}
                  onChange={handleParameterChange}
                  disabled={isPhotographic}
                />
                {!isPhotographic && parameters.artStyle && ART_STYLES_DATA.find(s => s.name === parameters.artStyle) && (
                    <div className={descriptionBoxClassName}>
                        <p><span className={descriptionTitleClassName}>Description:</span> {ART_STYLES_DATA.find(s => s.name === parameters.artStyle)?.description}</p>
                    </div>
                )}
              </div>
            )}
            
            <div>
                <ParameterSelector
                    label="Composition"
                    category={ParameterCategory.COMPOSITION}
                    options={PARAMETER_OPTIONS[ParameterCategory.COMPOSITION]}
                    value={parameters.composition}
                    onChange={handleParameterChange}
                />
                {parameters.composition && COMPOSITION_DEFINITIONS[parameters.composition] && (
                    <div className={descriptionBoxClassName}>
                        <p><span className={descriptionTitleClassName}>Definition:</span> {COMPOSITION_DEFINITIONS[parameters.composition]}</p>
                    </div>
                )}
            </div>

            <div>
              <ParameterSelector
                label="Angle"
                category={ParameterCategory.ANGLE}
                options={PARAMETER_OPTIONS[ParameterCategory.ANGLE]}
                value={parameters.angle}
                onChange={handleParameterChange}
              />
              {parameters.angle && ANGLE_DEFINITIONS[parameters.angle] && (
                  <div className={descriptionBoxClassName}>
                      <p><span className={descriptionTitleClassName}>Description:</span> {ANGLE_DEFINITIONS[parameters.angle]}</p>
                  </div>
              )}
            </div>

            <h2 className="text-xl font-semibold text-gray-800 dark:text-white border-b border-gray-200 dark:border-gray-700 pb-2 mt-4">2. Configure Output</h2>
            <div className="flex flex-col gap-2">
                <label htmlFor="orientation" className={labelClassName}>Orientation</label>
                <select 
                    id="orientation"
                    value={orientation} 
                    onChange={handleOrientationChange}
                    className={selectClassName}
                >
                    <option value="Square">Square (1:1)</option>
                    <option value="Portrait">Portrait (9:16)</option>
                    <option value="Landscape">Landscape (16:9)</option>
                </select>
            </div>

            <h2 className="text-xl font-semibold text-gray-800 dark:text-white border-b border-gray-200 dark:border-gray-700 pb-2 mt-4">3. Final Prompt</h2>
            <div className="flex flex-col gap-2 relative">
                <label htmlFor="prompt" className={labelClassName}>Edit or add custom details</label>
                <textarea
                    id="prompt"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Your generated prompt will appear here..."
                    rows={6}
                    className="w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                />
                 <button onClick={copyToClipboard} className="absolute top-9 right-2 text-gray-500 hover:text-indigo-500 dark:text-gray-400 dark:hover:text-indigo-400" title="Copy prompt">
                    {copySuccess ? 
                        <span className="text-sm text-indigo-500">{copySuccess}</span> :
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M8 3a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1z" /><path d="M6 3a2 2 0 00-2 2v11a2 2 0 002 2h8a2 2 0 002-2V5a2 2 0 00-2-2 3 3 0 01-3 3H9a3 3 0 01-3-3z" /></svg>
                    }
                </button>
            </div>
          </div>
          
          <div className="flex flex-col gap-6 p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
             <h2 className="text-xl font-semibold text-gray-800 dark:text-white border-b border-gray-200 dark:border-gray-700 pb-2">4. Generate Image</h2>
            <ImageDisplay
              isLoading={isLoading}
              error={error}
              generatedImage={generatedImage}
              onDownload={handleDownload}
            />
            <button
              onClick={handleGenerateClick}
              disabled={isLoading || !prompt}
              className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white font-bold py-3 px-4 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-gray-400 disabled:cursor-not-allowed dark:disabled:bg-gray-600"
            >
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  <span>Generating...</span>
                </>
              ) : (
                <>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14.59V11H9.41c-.88 0-1.32-1.07-.71-1.71l2.59-2.59a1 1 0 0 1 1.41 0l2.59 2.59c.62.63.17 1.71-.71 1.71H13v5.59a1 1 0 0 1-2 0z"/>
                  </svg>
                  <span>Generate Image</span>
                </>
              )}
            </button>
          </div>

        </div>
      </main>
    </div>
  );
};

export default App;
