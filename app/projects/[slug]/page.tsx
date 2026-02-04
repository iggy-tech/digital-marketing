import { notFound } from "next/navigation";
import Link from "next/link";
import ReactMarkdown from 'react-markdown';

// Import works data
import { works } from "@/data/works";

interface PageProps {
  params: {
    slug: string;
  };
}

export default function ProjectPage({ params }: PageProps) {
  const project = works.find((work) => work.slug === params.slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <Link 
          href="/projects" 
          className="inline-block mb-8 text-blue-500 hover:text-blue-600"
        >
          ← Volver a los proyectos
        </Link>
        
        <h1 className="text-4xl font-bold mb-6">{project.title}</h1>
        
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <img
            src={project.imageUrl}
            alt={project.title}
            className="w-full object-cover h-[400px]"
          />
          
          <div className="p-6">
            {project.markdownContent ? (
              <div className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-p:text-gray-700 prose-a:text-blue-600 prose-strong:text-gray-900 prose-ul:text-gray-700 prose-li:text-gray-700">
                <ReactMarkdown
                  components={{
                    h1: ({ node, ...props }) => <h1 className="text-4xl font-bold mb-6" {...props} />,
                    h2: ({ node, ...props }) => <h2 className="text-3xl font-semibold mb-4" {...props} />,
                    h3: ({ node, ...props }) => <h3 className="text-2xl font-semibold mb-3" {...props} />,
                    p: ({ node, ...props }) => <p className="mb-4" {...props} />,
                    ul: ({ node, ...props }) => <ul className="list-disc pl-6 mb-4" {...props} />,
                    ol: ({ node, ...props }) => <ol className="list-decimal pl-6 mb-4" {...props} />,
                    li: ({ node, ...props }) => <li className="mb-2" {...props} />,
                    a: ({ node, ...props }) => <a className="text-blue-600 hover:text-blue-800 underline" {...props} />,
                  }}
                >
                  {project.markdownContent}
                </ReactMarkdown>
              </div>
            ) : (
              <p className="text-gray-700 text-lg mb-6">{project.description}</p>
            )}
            
            {project.additionalImages && project.additionalImages.length > 0 && (
              <div className="mt-12">
                <h3 className="text-2xl font-semibold mb-6">Galería de Imágenes</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {project.additionalImages.map((image, index) => (
                    <div key={index} className="bg-gray-50 rounded-lg overflow-hidden">
                      <img
                        src={image.url}
                        alt={image.alt}
                        className="w-full h-48 object-cover"
                      />
                      {image.caption && (
                        <p className="p-4 text-sm text-gray-600 text-center">
                          {image.caption}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            <div className="flex flex-wrap gap-4 mt-8">
              <Link
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="inline-block px-6 py-3 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
              >
                Visit Website
              </Link>
              
              {project.playStoreUrl && (
                <Link
                  href={project.playStoreUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block"
                >
                  <img
                    src="/images/google-play-badge.png"
                    alt="Get it on Google Play"
                    width={160}
                    height={60}
                  />
                </Link>
              )}
              
              {project.appStoreUrl && (
                <Link
                  href={project.appStoreUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block"
                >
                  <img
                    src="/images/app-store-badge.png"
                    alt="Download on the App Store"
                    width={160}
                    height={60}
                  />
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 