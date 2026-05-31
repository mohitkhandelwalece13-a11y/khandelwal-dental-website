interface SectionHeaderProps {
  title: string;
  description: string;
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  description,
  className = "",
}) => {
  return (
    <div className={`text-center mb-12 ${className}`}>
      <h2 className="font-poppins font-bold text-3xl md:text-4xl text-gray-dark">{title}</h2>
      <div className="h-1 w-20 bg-primary mx-auto mt-4 mb-6"></div>
      <p className="text-gray-medium max-w-3xl mx-auto">{description}</p>
    </div>
  );
};

export default SectionHeader;
