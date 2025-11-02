export const mockBlogs = [
  {
    id: 1,
    title: 'Understanding OWASP Top 10 Security Vulnerabilities',
    slug: 'owasp-top-10-vulnerabilities',
    description: 'Learn about the most critical web application security vulnerabilities and how to prevent them.',
    content: `The OWASP Top 10 represents a broad consensus about the most critical security risks to web applications. Understanding these vulnerabilities is essential for building secure applications.

## 1. Broken Access Control
Flawed restrictions on what authenticated users can do. Allowing attackers to act as other users or gain elevated privileges.

## 2. Cryptographic Failures
Exposure of sensitive data due to improper encryption. Using weak cryptographic algorithms or poor key management.

## 3. Injection
Untrusted data sent to an interpreter as part of a command or query. SQL injection, command injection, and NoSQL injection are common examples.

## 4. Insecure Design
Missing security controls and design flaws. Threat modeling and secure design patterns are critical.

## 5. Security Misconfiguration
Incomplete configurations, default credentials, or unnecessary features left enabled. Regular security audits help identify misconfigurations.

## Prevention Strategies
- Implement principle of least privilege
- Use strong cryptography
- Validate and sanitize all inputs
- Implement proper logging and monitoring
- Regular security testing and code reviews`,
    category: 'Security',
    author: {
      firstName: 'John',
      lastName: 'Security',
      email: 'john@securitycouncil.com'
    },
    views: 1250,
    publishedAt: '2025-10-15',
    tags: ['OWASP', 'Security', 'Web Application'],
    status: 'published'
  },
  {
    id: 2,
    title: 'Cloud Security Best Practices for AWS',
    slug: 'aws-cloud-security-best-practices',
    description: 'Essential security practices for securing your AWS infrastructure and preventing unauthorized access.',
    content: `AWS provides powerful cloud services, but security requires proper configuration and monitoring. Here are the best practices.

## Identity and Access Management
- Use IAM roles instead of access keys
- Enable MFA for all users
- Implement least privilege principle
- Regularly audit IAM permissions

## Network Security
- Use VPCs to isolate resources
- Implement security groups and network ACLs
- Enable VPC Flow Logs
- Use AWS WAF for application protection

## Data Protection
- Enable encryption at rest and in transit
- Use KMS for key management
- Enable versioning on S3 buckets
- Implement bucket policies and ACLs

## Compliance and Monitoring
- Enable CloudTrail for audit logging
- Use CloudWatch for monitoring
- Enable AWS Config for compliance
- Regular security assessments`,
    category: 'Cloud',
    author: {
      firstName: 'Sarah',
      lastName: 'Cloud',
      email: 'sarah@securitycouncil.com'
    },
    views: 890,
    publishedAt: '2025-10-10',
    tags: ['AWS', 'Cloud', 'Security'],
    status: 'published'
  },
  {
    id: 3,
    title: 'PCI DSS Compliance: A Complete Guide',
    slug: 'pci-dss-compliance-guide',
    description: 'Everything you need to know about PCI DSS compliance requirements and implementation.',
    content: `PCI DSS (Payment Card Industry Data Security Standard) is critical for organizations handling credit card data.

## The 12 PCI DSS Requirements
1. Install and maintain firewall configuration
2. Do not use vendor-supplied defaults
3. Protect stored cardholder data
4. Encrypt transmission of cardholder data
5. Use and regularly update antivirus software
6. Develop and maintain secure systems
7. Restrict access by business need-to-know
8. Identify and authenticate access
9. Restrict physical access
10. Track and monitor access
11. Regularly test security systems
12. Maintain information security policy

## Compliance Levels
- Level 1: More than 6 million transactions per year
- Level 2: 1-6 million transactions per year
- Level 3: 20,000-1 million e-commerce transactions
- Level 4: Less than 20,000 e-commerce transactions

## Implementation Steps
- Conduct a gap assessment
- Develop a remediation plan
- Implement security controls
- Perform testing and validation
- Achieve certification`,
    category: 'Compliance',
    author: {
      firstName: 'Mike',
      lastName: 'Compliance',
      email: 'mike@securitycouncil.com'
    },
    views: 2100,
    publishedAt: '2025-10-05',
    tags: ['PCI-DSS', 'Compliance', 'Payment'],
    status: 'published'
  },
  {
    id: 4,
    title: 'Social Engineering: Protecting Your Team',
    slug: 'social-engineering-protection',
    description: 'Learn how to recognize and prevent social engineering attacks targeting your organization.',
    content: `Social engineering is one of the most effective attack vectors. Attackers manipulate people into divulging confidential information.

## Common Social Engineering Attacks
- Phishing: Fraudulent emails requesting sensitive information
- Pretexting: Creating a fabricated scenario to extract information
- Baiting: Offering something enticing to get access
- Tailgating: Following authorized personnel to gain access
- Vishing: Phone-based social engineering

## Warning Signs
- Unsolicited requests for personal or financial information
- Urgent requests to bypass normal procedures
- Requests from people not verifying their identity
- Offers that seem too good to be true
- Pressure to act quickly

## Defense Strategies
- Regular security awareness training
- Implement verification procedures
- Use multi-factor authentication
- Create a security-aware culture
- Report suspicious activities
- Never share passwords or sensitive data`,
    category: 'Training',
    author: {
      firstName: 'Emma',
      lastName: 'Training',
      email: 'emma@securitycouncil.com'
    },
    views: 1550,
    publishedAt: '2025-09-28',
    tags: ['Social Engineering', 'Training', 'Security Awareness'],
    status: 'published'
  },
  {
    id: 5,
    title: 'Zero Trust Architecture: The Future of Security',
    slug: 'zero-trust-architecture',
    description: 'Understanding Zero Trust principles and how to implement them in your organization.',
    content: `Zero Trust is a security model that assumes no user or device is trustworthy by default. Every access request must be verified.

## Core Principles
1. Verify explicitly: Always authenticate and authorize
2. Use least privilege: Grant minimum required access
3. Assume breach: Operate as if a breach has occurred
4. Inspect and log: Monitor all traffic and activities
5. Secure by default: Fail securely, minimize attack surface

## Implementation Components
- Identity verification (MFA, passwordless)
- Device security (antivirus, encryption)
- Network segmentation (microsegmentation)
- Application security (API security, validation)
- Data security (encryption, classification)
- Monitoring and logging

## Benefits
- Reduced lateral movement
- Better threat detection
- Improved compliance
- Enhanced incident response
- Stronger security posture`,
    category: 'Architecture',
    author: {
      firstName: 'David',
      lastName: 'Architecture',
      email: 'david@securitycouncil.com'
    },
    views: 920,
    publishedAt: '2025-09-20',
    tags: ['Zero Trust', 'Architecture', 'Security'],
    status: 'published'
  },
  {
    id: 6,
    title: 'Incident Response Plan: Step-by-Step Guide',
    slug: 'incident-response-plan-guide',
    description: 'Create an effective incident response plan to minimize damage from security incidents.',
    content: `An incident response plan is essential for minimizing damage and recovering quickly from security incidents.

## Incident Response Phases
1. Preparation: Build team and tools
2. Detection: Identify security incidents
3. Analysis: Determine scope and impact
4. Containment: Stop the attack
5. Eradication: Remove the threat
6. Recovery: Restore systems
7. Lessons Learned: Improve process

## Key Components
- Incident response team
- Communication procedures
- Escalation procedures
- Evidence preservation procedures
- Roles and responsibilities
- Contact information
- Tools and resources

## Best Practices
- Document all incidents
- Maintain incident timeline
- Preserve evidence
- Communicate transparently
- Conduct post-incident review
- Update procedures based on lessons learned`,
    category: 'Incident Response',
    author: {
      firstName: 'Alex',
      lastName: 'Response',
      email: 'alex@securitycouncil.com'
    },
    views: 1800,
    publishedAt: '2025-09-15',
    tags: ['Incident Response', 'Planning', 'Security'],
    status: 'published'
  },
];

export default mockBlogs;
