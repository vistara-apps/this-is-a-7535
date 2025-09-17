import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { FeatureCard } from '../common/FeatureCard';
import { 
  Download, 
  FileText, 
  File, 
  FileImage, 
  Book,
  AlertCircle,
  CheckCircle,
  Settings,
  Zap
} from 'lucide-react';

const exportFormats = [
  {
    id: 'pdf',
    name: 'PDF Document',
    icon: FileText,
    description: 'Professional PDF with formatted text and images',
    extension: '.pdf',
    features: ['Formatted text', 'Images', 'Table of contents', 'Page numbers']
  },
  {
    id: 'docx',
    name: 'Word Document',
    icon: File,
    description: 'Microsoft Word compatible document',
    extension: '.docx',
    features: ['Editable text', 'Comments', 'Track changes', 'Styles']
  },
  {
    id: 'markdown',
    name: 'Markdown',
    icon: FileText,
    description: 'Plain text with markdown formatting',
    extension: '.md',
    features: ['Universal format', 'Version control friendly', 'Lightweight', 'Web compatible']
  },
  {
    id: 'json',
    name: 'JSON Data',
    icon: File,
    description: 'Structured data format for developers',
    extension: '.json',
    features: ['Machine readable', 'API compatible', 'Structured data', 'Version control']
  }
];

const exportTemplates = [
  {
    id: 'story-bible',
    name: 'Story Bible',
    icon: Book,
    description: 'Complete world guide with all elements',
    includes: ['Characters', 'World building', 'Plot outlines', 'Themes']
  },
  {
    id: 'character-sheets',
    name: 'Character Sheets',
    icon: FileImage,
    description: 'Individual character profiles and details',
    includes: ['Character descriptions', 'Backstories', 'Relationships', 'Development arcs']
  },
  {
    id: 'plot-outline',
    name: 'Plot Outline',
    icon: FileText,
    description: 'Structured story progression and beats',
    includes: ['Story arcs', 'Scene breakdowns', 'Plot points', 'Pacing notes']
  },
  {
    id: 'world-guide',
    name: 'World Guide',
    icon: FileImage,
    description: 'Comprehensive world-building reference',
    includes: ['Geography', 'History', 'Magic systems', 'Cultures']
  }
];

export function Export() {
  const { state, getCurrentProjectElements } = useApp();
  const [selectedFormat, setSelectedFormat] = useState('pdf');
  const [selectedTemplate, setSelectedTemplate] = useState('story-bible');
  const [exportOptions, setExportOptions] = useState({
    includeImages: true,
    includeMetadata: true,
    tableOfContents: true,
    pageNumbers: true
  });
  const [isExporting, setIsExporting] = useState(false);
  const [exportSuccess, setExportSuccess] = useState(false);

  const projectElements = getCurrentProjectElements();
  const selectedFormatData = exportFormats.find(f => f.id === selectedFormat);
  const selectedTemplateData = exportTemplates.find(t => t.id === selectedTemplate);

  const handleExport = async () => {
    if (!state.currentProject || projectElements.length === 0) return;

    setIsExporting(true);

    // Simulate export process
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Generate export data
    const exportData = {
      project: state.currentProject,
      elements: projectElements,
      template: selectedTemplate,
      format: selectedFormat,
      options: exportOptions,
      exportedAt: new Date().toISOString()
    };

    // Create and download file
    const filename = `${state.currentProject.title.replace(/\s+/g, '-').toLowerCase()}-${selectedTemplate}.${selectedFormatData.extension.slice(1)}`;
    
    if (selectedFormat === 'json') {
      downloadJSON(exportData, filename);
    } else {
      downloadText(generateFormattedContent(exportData), filename);
    }

    setIsExporting(false);
    setExportSuccess(true);
    setTimeout(() => setExportSuccess(false), 3000);
  };

  const downloadJSON = (data, filename) => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const downloadText = (content, filename) => {
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const generateFormattedContent = (data) => {
    let content = '';
    
    if (selectedFormat === 'markdown') {
      content += `# ${data.project.title}\n\n`;
      content += `**Genre:** ${data.project.genre}\n\n`;
      content += `**Description:** ${data.project.description}\n\n`;
      content += `---\n\n`;
      
      const groupedElements = data.elements.reduce((acc, element) => {
        if (!acc[element.type]) acc[element.type] = [];
        acc[element.type].push(element);
        return acc;
      }, {});

      Object.entries(groupedElements).forEach(([type, elements]) => {
        content += `## ${type.charAt(0).toUpperCase() + type.slice(1)} Elements\n\n`;
        elements.forEach(element => {
          content += `### ${element.title}\n\n`;
          content += `${element.content}\n\n`;
        });
      });
    } else {
      // Plain text format for other types
      content += `${data.project.title}\n`;
      content += `${'='.repeat(data.project.title.length)}\n\n`;
      content += `Genre: ${data.project.genre}\n`;
      content += `Description: ${data.project.description}\n\n`;
      
      const groupedElements = data.elements.reduce((acc, element) => {
        if (!acc[element.type]) acc[element.type] = [];
        acc[element.type].push(element);
        return acc;
      }, {});

      Object.entries(groupedElements).forEach(([type, elements]) => {
        content += `${type.toUpperCase()} ELEMENTS\n`;
        content += `${'-'.repeat(type.length + 9)}\n\n`;
        elements.forEach(element => {
          content += `${element.title}\n`;
          content += `${'-'.repeat(element.title.length)}\n`;
          content += `${element.content}\n\n`;
        });
      });
    }

    return content;
  };

  return (
    <div className="p-lg max-w-4xl mx-auto space-y-xxl">
      {/* Header */}
      <div className="text-center space-y-md">
        <div className="flex items-center justify-center gap-3">
          <Download className="w-8 h-8 text-primary" />
          <h1 className="text-3xl font-bold text-text">Export Story Elements</h1>
        </div>
        <p className="text-muted max-w-2xl mx-auto">
          Export your story elements in various formats for sharing, backup, or use in other applications.
        </p>
      </div>

      {state.currentProject ? (
        <div className="space-y-xxl">
          {/* Project Summary */}
          <FeatureCard title="Project Overview" variant="elevated">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">{projectElements.length}</div>
                <div className="text-sm text-muted">Total Elements</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-accent">
                  {projectElements.filter(e => e.type === 'character').length}
                </div>
                <div className="text-sm text-muted">Characters</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  {projectElements.filter(e => e.type === 'world').length}
                </div>
                <div className="text-sm text-muted">World Elements</div>
              </div>
            </div>
          </FeatureCard>

          {/* Export Configuration */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-xxl">
            {/* Template Selection */}
            <div className="space-y-lg">
              <h2 className="text-xl font-semibold text-text">Choose Template</h2>
              <div className="space-y-md">
                {exportTemplates.map((template) => {
                  const Icon = template.icon;
                  return (
                    <label
                      key={template.id}
                      className={`
                        block p-lg border-2 rounded-xl cursor-pointer transition-all
                        ${selectedTemplate === template.id
                          ? 'border-primary bg-primary/5'
                          : 'border-gray-200 hover:border-gray-300'
                        }
                      `}
                    >
                      <input
                        type="radio"
                        name="template"
                        value={template.id}
                        checked={selectedTemplate === template.id}
                        onChange={(e) => setSelectedTemplate(e.target.value)}
                        className="sr-only"
                      />
                      <div className="flex items-start gap-md">
                        <Icon className={`w-6 h-6 mt-1 ${
                          selectedTemplate === template.id ? 'text-primary' : 'text-muted'
                        }`} />
                        <div className="flex-1">
                          <h3 className="font-semibold text-text">{template.name}</h3>
                          <p className="text-sm text-muted mb-md">{template.description}</p>
                          <div className="flex flex-wrap gap-1">
                            {template.includes.map((item) => (
                              <span
                                key={item}
                                className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md"
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Format & Options */}
            <div className="space-y-lg">
              <h2 className="text-xl font-semibold text-text">Export Format</h2>
              
              {/* Format Selection */}
              <div className="space-y-md">
                {exportFormats.map((format) => {
                  const Icon = format.icon;
                  return (
                    <label
                      key={format.id}
                      className={`
                        block p-md border-2 rounded-lg cursor-pointer transition-all
                        ${selectedFormat === format.id
                          ? 'border-primary bg-primary/5'
                          : 'border-gray-200 hover:border-gray-300'
                        }
                      `}
                    >
                      <input
                        type="radio"
                        name="format"
                        value={format.id}
                        checked={selectedFormat === format.id}
                        onChange={(e) => setSelectedFormat(e.target.value)}
                        className="sr-only"
                      />
                      <div className="flex items-center gap-md">
                        <Icon className={`w-5 h-5 ${
                          selectedFormat === format.id ? 'text-primary' : 'text-muted'
                        }`} />
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <h4 className="font-medium text-text">{format.name}</h4>
                            <span className="text-xs text-muted font-mono">
                              {format.extension}
                            </span>
                          </div>
                          <p className="text-xs text-muted">{format.description}</p>
                        </div>
                      </div>
                    </label>
                  );
                })}
              </div>

              {/* Export Options */}
              <FeatureCard title="Export Options" variant="elevated">
                <div className="space-y-sm">
                  {Object.entries(exportOptions).map(([key, value]) => (
                    <label key={key} className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={value}
                        onChange={(e) => setExportOptions({
                          ...exportOptions,
                          [key]: e.target.checked
                        })}
                        className="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary/20"
                      />
                      <span className="text-sm text-text capitalize">
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </span>
                    </label>
                  ))}
                </div>
              </FeatureCard>
            </div>
          </div>

          {/* Export Action */}
          <FeatureCard title="Ready to Export" variant="interactive">
            <div className="text-center space-y-lg">
              <div className="space-y-sm">
                <h3 className="font-semibold text-text">
                  {selectedTemplateData?.name} as {selectedFormatData?.name}
                </h3>
                <p className="text-sm text-muted">
                  {projectElements.length} elements will be exported from "{state.currentProject.title}"
                </p>
              </div>

              {exportSuccess && (
                <div className="flex items-center justify-center gap-2 p-md bg-green-50 border border-green-200 rounded-lg">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-green-800 font-medium">Export completed successfully!</span>
                </div>
              )}

              <button
                onClick={handleExport}
                disabled={isExporting || projectElements.length === 0}
                className={`
                  flex items-center gap-3 px-xxl py-lg rounded-xl font-semibold transition-all mx-auto
                  ${isExporting || projectElements.length === 0
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    : 'bg-primary text-white hover:bg-primary/90 hover:scale-105'
                  }
                `}
              >
                {isExporting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Exporting...
                  </>
                ) : (
                  <>
                    <Download className="w-5 h-5" />
                    Export {selectedTemplateData?.name}
                  </>
                )}
              </button>

              {projectElements.length === 0 && (
                <p className="text-sm text-muted">
                  Create some story elements first to enable export functionality.
                </p>
              )}
            </div>
          </FeatureCard>

          {/* Features Preview */}
          {selectedFormatData && (
            <FeatureCard title="Format Features" variant="elevated">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-md">
                {selectedFormatData.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-2 p-sm bg-gray-50 rounded-lg">
                    <Zap className="w-3 h-3 text-primary" />
                    <span className="text-xs text-text">{feature}</span>
                  </div>
                ))}
              </div>
            </FeatureCard>
          )}
        </div>
      ) : (
        <div className="text-center py-xxl">
          <AlertCircle className="w-12 h-12 text-muted mx-auto mb-md" />
          <h3 className="text-lg font-semibold text-text mb-sm">No Project Selected</h3>
          <p className="text-muted">Please select or create a project to export story elements.</p>
        </div>
      )}
    </div>
  );
}