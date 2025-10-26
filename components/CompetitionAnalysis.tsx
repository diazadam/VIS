import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { analyzeCompetition, dataUrlToGenerativePart } from '../services/geminiService';
import { EtsyListing } from '../types';
import * as etsyService from '../services/etsyService';
import Card from './Card';
import Button from './Button';
import Spinner from './Spinner';
import { Icon } from './Icon';
import { useEtsy } from '../contexts/EtsyProvider';

const CompetitionAnalysis: React.FC = () => {
  const { isConnected, connect } = useEtsy();
  const [userListingUrl, setUserListingUrl] = useState('');
  const [competitorKeyword, setCompetitorKeyword] = useState('');

  const [userListing, setUserListing] = useState<EtsyListing | null>(null);
  const [competitorListings, setCompetitorListings] = useState<EtsyListing[]>([]);

  const [analysisResult, setAnalysisResult] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    if (!userListingUrl || !competitorKeyword) {
      setError('Please provide your Etsy listing URL and a competitor keyword.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);
    setUserListing(null);
    setCompetitorListings([]);

    try {
      // Fetch user and competitor data from mock service
      const fetchedUserListing = await etsyService.getListingByUrl(userListingUrl);
      const fetchedCompetitorListings = await etsyService.findListingsByKeyword(competitorKeyword);
      setUserListing(fetchedUserListing);
      setCompetitorListings(fetchedCompetitorListings);

      // Convert images to generative parts for Gemini
      const userImagePart = await dataUrlToGenerativePart(fetchedUserListing.MainImage.url_fullxfull);
      const competitorImageParts = await Promise.all(
        fetchedCompetitorListings.map(listing => dataUrlToGenerativePart(listing.MainImage.url_fullxfull))
      );
      
      const result = await analyzeCompetition(userImagePart, competitorImageParts);
      setAnalysisResult(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };
  
  if (!isConnected) {
    return (
        <Card title="Competition Visual Analysis" description="Connect your Etsy account to analyze your listings against top competitors.">
            <div className="mt-8 text-center">
                <Icon name="etsy" className="mx-auto h-16 w-16 text-gray-500" />
                <p className="mt-4 text-gray-300">This tool requires an Etsy connection.</p>
                <Button onClick={connect} className="mt-4 mx-auto">
                    <Icon name="etsy" className="h-5 w-5 mr-2" />
                    Connect to Etsy
                </Button>
            </div>
        </Card>
    )
  }

  return (
    <Card
      title="Competition Visual Analysis"
      description="See how your product photos stack up against top sellers on Etsy and get actionable AI insights."
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-6">
        {/* INPUTS COLUMN */}
        <div className="flex flex-col space-y-6">
          <div>
            <label htmlFor="userUrl" className="block text-lg font-semibold text-white mb-2">1. Your Etsy Listing URL</label>
            <input
              id="userUrl"
              type="text"
              value={userListingUrl}
              onChange={(e) => setUserListingUrl(e.target.value)}
              placeholder="https://www.etsy.com/listing/..."
              className="w-full p-2 bg-gray-800 border border-gray-600 rounded-md focus:ring-brand-primary focus:border-brand-primary text-white"
            />
          </div>
          <div>
            <label htmlFor="competitorKeyword" className="block text-lg font-semibold text-white mb-2">2. Competitor Keyword</label>
            <input
              id="competitorKeyword"
              type="text"
              value={competitorKeyword}
              onChange={(e) => setCompetitorKeyword(e.target.value)}
              placeholder="e.g., handmade ceramic mug"
              className="w-full p-2 bg-gray-800 border border-gray-600 rounded-md focus:ring-brand-primary focus:border-brand-primary text-white"
            />
             <p className="text-sm text-gray-400 mt-2">Enter the main search term customers use to find your product.</p>
          </div>
          
          <Button onClick={handleAnalyze} disabled={isLoading || !userListingUrl || !competitorKeyword} className="w-full justify-center !mt-8">
            {isLoading ? <Spinner /> : <Icon name="search" className="h-5 w-5 mr-2" />}
            Analyze Against Competitors
          </Button>
           {error && <p className="text-red-400 text-sm mt-2 text-center">{error}</p>}
        </div>
        
        {/* RESULTS COLUMN */}
        <div className="flex flex-col space-y-4">
          <h3 className="text-lg font-semibold text-white">3. Analysis & Results</h3>
          <div className="w-full min-h-[500px] bg-gray-800 rounded-lg p-4 border border-gray-600 overflow-y-auto">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center h-full">
                <Spinner size="lg" />
                <p className="mt-2 text-gray-400">Fetching listings & analyzing...</p>
              </div>
            ) : analysisResult ? (
              <div>
                {(userListing || competitorListings.length > 0) && (
                    <div className="mb-6 pb-4 border-b border-gray-700">
                        <h4 className="font-bold text-white mb-2">Images Analyzed:</h4>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                           {userListing && (
                               <div>
                                 <img src={userListing.MainImage.url_fullxfull} alt={userListing.title} className="w-full h-auto object-cover rounded border-2 border-brand-primary" />
                                 <p className="text-xs text-center mt-1 text-brand-primary font-semibold">Your Image</p>
                               </div>
                           )}
                           {competitorListings.map(l => (
                               <div key={l.listing_id}>
                                   <img src={l.MainImage.url_fullxfull} alt={l.title} className="w-full h-auto object-cover rounded" />
                                   <p className="text-xs text-center mt-1 text-gray-400">Competitor</p>
                               </div>
                           ))}
                        </div>
                    </div>
                )}
                <article className="prose prose-invert prose-sm max-w-none">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {analysisResult}
                    </ReactMarkdown>
                </article>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-center text-gray-500">
                <Icon name="chart" className="mx-auto h-12 w-12" />
                <p>Your competitive analysis will appear here</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
};

export default CompetitionAnalysis;