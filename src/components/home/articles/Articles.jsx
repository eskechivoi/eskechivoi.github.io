import React, { useState } from 'react';

const Articles = ({ articles }) => {
    const [openPdfIndex, setOpenPdfIndex] = useState(null);

    const togglePdfPreview = (index) => {
        if (openPdfIndex === index) {
            setOpenPdfIndex(null);
        } else {
            setOpenPdfIndex(index);
        }
    };

    const getCategoryBadgeStyle = (cat) => {
        if (cat.includes('AWS') || cat.includes('Cloud')) return 'bg-primary text-white';
        if (cat.includes('Cryptography') || cat.includes('Security')) return 'text-white';
        if (cat.includes('Forensics')) return 'bg-warning text-dark';
        return 'bg-info text-dark';
    };

    const getCategoryCustomStyle = (cat) => {
        if (cat.includes('Cryptography') || cat.includes('Security')) {
            return { backgroundColor: '#17494d' };
        }
        return {};
    };

    return (
        <div className="container py-5">
            <h2 className="text-center fw-bold mb-3" style={{ color: '#1a6064' }}>Articles</h2>
            <p className="text-center text-muted mb-4">Technical write-ups, guides, and security research</p>
            <hr className="hr-socials mb-5"/>

            <div className="row g-4 justify-content-center">
                {articles.map((article, index) => {
                    const isPreviewOpen = openPdfIndex === index;

                    return (
                        <div className="col-lg-10" key={index}>
                            <div className="card shadow-sm border-0 rounded-4 p-4 bg-white article-card-modern">
                                <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
                                    <div className="d-flex align-items-center gap-2">
                                        <span className={`badge px-3 py-1 rounded-pill fw-bold ${article.language === 'EN' ? 'bg-secondary text-white' : 'bg-dark text-white'}`}>
                                            {article.language}
                                        </span>
                                        <span 
                                            className={`badge px-3 py-1 rounded-pill fw-semibold ${getCategoryBadgeStyle(article.category)}`}
                                            style={getCategoryCustomStyle(article.category)}
                                        >
                                            {article.category}
                                        </span>
                                    </div>
                                </div>

                                <p className="text-dark fs-6 mb-4 fw-medium" style={{ lineHeight: '1.6' }}>
                                    {article.text}
                                </p>

                                <div className="d-flex flex-wrap align-items-center gap-3">
                                    {article.pdfLink ? (
                                        <>
                                            <a 
                                                href={article.pdfLink} 
                                                download 
                                                className="btn btn-outline-dark btn-sm rounded-pill px-4 py-2 d-flex align-items-center gap-2 fw-semibold"
                                            >
                                                <ion-icon name="download-outline" style={{fontSize: '1.1rem'}}></ion-icon> Download PDF
                                            </a>
                                            <button 
                                                onClick={() => togglePdfPreview(index)}
                                                className={`btn btn-sm rounded-pill px-4 py-2 d-flex align-items-center gap-2 fw-semibold shadow-sm ${isPreviewOpen ? 'text-white' : 'text-dark'}`}
                                                style={{ backgroundColor: isPreviewOpen ? '#1a6064' : '#63ccec' }}
                                            >
                                                <ion-icon name={isPreviewOpen ? "eye-off-outline" : "eye-outline"} style={{fontSize: '1.1rem'}}></ion-icon> 
                                                {isPreviewOpen ? 'Close Preview' : 'Preview PDF'}
                                            </button>
                                        </>
                                    ) : (
                                        <a 
                                            href={`/articles/${article.mdName}`} 
                                            className="btn btn-dark btn-sm rounded-pill px-4 py-2 d-flex align-items-center gap-2 fw-semibold"
                                        >
                                            <ion-icon name="document-text-outline" style={{fontSize: '1.1rem'}}></ion-icon> Read Article
                                        </a>
                                    )}
                                </div>

                                {/* Inline PDF Viewer directly below the selected article */}
                                {isPreviewOpen && article.pdfLink && (
                                    <div className="mt-4 pt-3 border-top animate-fade-in">
                                        <div className="ratio ratio-16x9 rounded-4 overflow-hidden shadow border mb-3" style={{ height: '500px' }}>
                                            <iframe 
                                                src={article.pdfLink} 
                                                title="PDF Inline Preview" 
                                                className="w-100 h-100 border-0"
                                            ></iframe>
                                        </div>
                                        <div className="d-flex justify-content-end">
                                            <button 
                                                onClick={() => togglePdfPreview(index)}
                                                className="btn btn-sm rounded-pill px-4 py-2 d-flex align-items-center gap-2 fw-semibold shadow-sm text-white"
                                                style={{ backgroundColor: '#1a6064' }}
                                            >
                                                <ion-icon name="eye-off-outline" style={{fontSize: '1.1rem'}}></ion-icon> Close Preview
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Articles;
