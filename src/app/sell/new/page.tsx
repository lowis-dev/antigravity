'use client';

import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Upload } from 'lucide-react';

interface ListingFormData {
    title: string;
    description: string;
    startingPrice: string;
    images: string[];
}

export default function NewListingPage() {
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState<ListingFormData>({
        title: '',
        description: '',
        startingPrice: '',
        images: [],
    });

    const updateFormData = (field: keyof ListingFormData, value: string | string[]) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const handleNext = () => {
        if (currentStep < 3) setCurrentStep(currentStep + 1);
    };

    const handleBack = () => {
        if (currentStep > 1) setCurrentStep(currentStep - 1);
    };

    const handleSubmit = () => {
        console.log('Listing created:', formData);
        alert('Listing created successfully! (Check console for data)');
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-black via-zinc-900 to-black py-12 px-4">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-white mb-2">Create New Listing</h1>
                    <p className="text-gray-400">List your luxury timepiece in 3 simple steps</p>
                </div>

                {/* Progress Indicator */}
                <div className="mb-12">
                    <div className="flex items-center justify-between mb-4">
                        {[1, 2, 3].map((step) => (
                            <div key={step} className="flex items-center flex-1">
                                <div
                                    className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all ${currentStep >= step
                                            ? 'border-blue-500 bg-blue-500 text-white'
                                            : 'border-gray-600 bg-transparent text-gray-600'
                                        }`}
                                >
                                    {currentStep > step ? <Check className="w-5 h-5" /> : step}
                                </div>
                                {step < 3 && (
                                    <div
                                        className={`flex-1 h-1 mx-2 transition-all ${currentStep > step ? 'bg-blue-500' : 'bg-gray-700'
                                            }`}
                                    />
                                )}
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className={currentStep >= 1 ? 'text-blue-400' : 'text-gray-600'}>
                            Details
                        </span>
                        <span className={currentStep >= 2 ? 'text-blue-400' : 'text-gray-600'}>
                            Media
                        </span>
                        <span className={currentStep >= 3 ? 'text-blue-400' : 'text-gray-600'}>
                            Preview
                        </span>
                    </div>
                </div>

                {/* Form Card */}
                <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-8 shadow-2xl">
                    {/* Step 1: Details */}
                    {currentStep === 1 && (
                        <div className="space-y-6">
                            <h2 className="text-2xl font-bold text-white mb-6">Listing Details</h2>

                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">
                                    Title *
                                </label>
                                <input
                                    type="text"
                                    value={formData.title}
                                    onChange={(e) => updateFormData('title', e.target.value)}
                                    placeholder="e.g., Rolex Submariner Date 41mm"
                                    className="w-full px-4 py-3 bg-black border border-zinc-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">
                                    Description *
                                </label>
                                <textarea
                                    value={formData.description}
                                    onChange={(e) => updateFormData('description', e.target.value)}
                                    placeholder="Describe the condition, history, and features of your watch..."
                                    rows={6}
                                    className="w-full px-4 py-3 bg-black border border-zinc-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">
                                    Starting Price (USD) *
                                </label>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg">
                                        $
                                    </span>
                                    <input
                                        type="number"
                                        value={formData.startingPrice}
                                        onChange={(e) => updateFormData('startingPrice', e.target.value)}
                                        placeholder="10000"
                                        className="w-full pl-8 pr-4 py-3 bg-black border border-zinc-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Step 2: Media */}
                    {currentStep === 2 && (
                        <div className="space-y-6">
                            <h2 className="text-2xl font-bold text-white mb-6">Upload Images</h2>

                            <div className="border-2 border-dashed border-zinc-700 rounded-xl p-12 text-center hover:border-blue-500 transition-all cursor-pointer bg-black/50">
                                <Upload className="w-16 h-16 mx-auto mb-4 text-gray-500" />
                                <p className="text-lg text-gray-300 mb-2">
                                    Drop your images here or click to browse
                                </p>
                                <p className="text-sm text-gray-500">
                                    Support for JPG, PNG. Max 10 images.
                                </p>
                                <button className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all">
                                    Choose Files
                                </button>
                            </div>

                            {/* Mock Image Preview */}
                            <div className="grid grid-cols-3 gap-4">
                                {[1, 2, 3].map((i) => (
                                    <div
                                        key={i}
                                        className="aspect-square bg-zinc-800 rounded-lg border border-zinc-700 flex items-center justify-center"
                                    >
                                        <span className="text-gray-600 text-sm">Image {i}</span>
                                    </div>
                                ))}
                            </div>

                            <p className="text-sm text-gray-400 italic">
                                * This is a mock UI. File upload functionality not implemented yet.
                            </p>
                        </div>
                    )}

                    {/* Step 3: Preview */}
                    {currentStep === 3 && (
                        <div className="space-y-6">
                            <h2 className="text-2xl font-bold text-white mb-6">Preview Your Listing</h2>

                            <div className="bg-black border border-zinc-800 rounded-xl p-6">
                                <div className="flex gap-6">
                                    <div className="w-48 h-48 bg-zinc-800 rounded-lg flex items-center justify-center flex-shrink-0">
                                        <span className="text-gray-600">Image Preview</span>
                                    </div>

                                    <div className="flex-1">
                                        <h3 className="text-2xl font-bold text-white mb-3">
                                            {formData.title || 'Untitled Listing'}
                                        </h3>
                                        <p className="text-gray-400 mb-4 line-clamp-3">
                                            {formData.description || 'No description provided.'}
                                        </p>
                                        <div className="flex items-baseline gap-2">
                                            <span className="text-sm text-gray-500">Starting Price:</span>
                                            <span className="text-3xl font-bold text-blue-400">
                                                ${formData.startingPrice || '0'}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
                                <p className="text-yellow-300 text-sm">
                                    <strong>Note:</strong> This is a preview. Clicking "Create Listing" will log the data to the console.
                                </p>
                            </div>
                        </div>
                    )}

                    {/* Navigation Buttons */}
                    <div className="flex justify-between mt-8 pt-6 border-t border-zinc-800">
                        <button
                            onClick={handleBack}
                            disabled={currentStep === 1}
                            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all ${currentStep === 1
                                    ? 'bg-zinc-800 text-gray-600 cursor-not-allowed'
                                    : 'bg-zinc-800 text-white hover:bg-zinc-700'
                                }`}
                        >
                            <ArrowLeft className="w-4 h-4" />
                            Back
                        </button>

                        {currentStep < 3 ? (
                            <button
                                onClick={handleNext}
                                className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-all"
                            >
                                Next
                                <ArrowRight className="w-4 h-4" />
                            </button>
                        ) : (
                            <button
                                onClick={handleSubmit}
                                className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg shadow-blue-500/50"
                            >
                                <Check className="w-5 h-5" />
                                Create Listing
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
